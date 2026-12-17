"""Claude API-equivalent estimates using the shared frozen model-rate catalog.

Native input_tokens are uncached input; cache read and writes are separate. Missing
TTL, mode or components stay unpriced. Export estimates are selected by the caller
and never added to this alternative estimate. No subscription charges are inferred.
"""
from decimal import Decimal, DecimalException

RATE_FIELDS = ('input_per_million','cached_input_per_million','cache_creation_5m_per_million','cache_creation_1h_per_million','output_per_million')


def valid_rate(tariff):
    """Validate one explicit tariff; malformed overrides never fall back silently."""
    if (not isinstance(tariff,dict) or tariff.get('provider') != 'anthropic'
            or tariff.get('currency') != 'USD' or tariff.get('unit') != 'per_million_tokens'
            or not all(isinstance(tariff.get(k),str) and tariff[k].strip() for k in ('source_ref','effective_date','rate_id'))):
        return False
    long = tariff.get('long_context',{})
    if not isinstance(long,dict):
        return False
    if long and (type(long.get('above_input_tokens')) is not int or long['above_input_tokens'] < 0 or 'all_token_multiplier' not in long):
        return False
    try:
        raw_values = [tariff[k] for k in RATE_FIELDS]
        raw_values += [tariff[k] for k in ('fast_multiplier',) if k in tariff]
        if long:
            raw_values.append(long['all_token_multiplier'])
        if any(len(str(value)) > 128 for value in raw_values):
            return False
        values = [Decimal(str(value)) for value in raw_values]
        # Bound untrusted numeric representations before arithmetic/formatting.
        # This generous range covers tariffs, not arbitrary scientific numbers.
        return all(value.is_finite() and value >= 0 and abs(value.adjusted()) <= 64
                   and len(value.as_tuple().digits) <= 64 for value in values)
    except (KeyError,ValueError,DecimalException):
        return False


def unknown_reason(record, rates):
    """Explain why this exact record cannot be priced by the selected catalog."""
    if record.get('model') not in rates:
        return 'model_rate_missing'
    if not valid_rate(rates[record['model']]):
        return 'invalid_model_rate'
    if any(record.get(k) is None for k in ('input_tokens','cache_read_input_tokens','output_tokens')):
        return 'incomplete_token_components'
    writes = [record.get(k) for k in ('cache_creation_5m_tokens','cache_creation_1h_tokens')]
    if None in writes or record.get('cache_creation_input_tokens') != sum(writes):
        return 'incomplete_or_inconsistent_cache_TTL'
    tier, speed, geo = (record.get(k) for k in ('service_tier','speed','inference_geo'))
    if (tier not in ('standard','batch') or speed not in ('standard','fast') or geo not in ('global','us')
            or tier == 'batch' and speed == 'fast' or speed == 'fast' and 'fast_multiplier' not in rates[record['model']]):
        return 'unsupported_service_tier_speed_or_geo'
    return 'tariff_arithmetic_unrepresentable'


def price_components(record, rates):
    """Return exact Decimal components or None for insufficient applicability."""
    tariff = rates.get(record.get('model'))
    if not valid_rate(tariff):
        return None
    keys = ('input_tokens','cache_read_input_tokens','cache_creation_5m_tokens','cache_creation_1h_tokens','output_tokens')
    counts = [record.get(k) for k in keys]
    if any(v is not None and (type(v) is not int or v < 0) for v in counts):
        raise ValueError('Claude token counts must be nonnegative integers or null')
    if None in counts or record.get('cache_creation_input_tokens') != counts[2] + counts[3]:
        return None
    tier, speed, geo = (record.get(k) for k in ('service_tier','speed','inference_geo'))
    if tier not in ('standard','batch') or speed not in ('standard','fast') or geo not in ('global','us') or tier == 'batch' and speed == 'fast':
        return None
    if speed == 'fast' and 'fast_multiplier' not in tariff:
        return None
    names = RATE_FIELDS
    if any(k not in tariff for k in names):
        return None
    values = [Decimal(str(tariff[k])) for k in names]
    try:
        modifier = (Decimal('0.5') if tier == 'batch' else Decimal(1)) * (Decimal('1.1') if geo == 'us' else Decimal(1))
        if speed == 'fast':
            modifier *= Decimal(str(tariff['fast_multiplier']))
        long = tariff.get('long_context') or {}
        threshold = long.get('above_input_tokens')
        if threshold is not None and sum(counts[:4]) > threshold:
            modifier *= Decimal(str(long['all_token_multiplier']))
        parts = {k:Decimal(count)*rate*modifier/Decimal(1000000) for k,count,rate in zip(('uncached_input','cached_input','cache_creation_5m','cache_creation_1h','output'),counts,values)}
        return dict(parts,total=sum(parts.values()),input_multiplier=modifier,output_multiplier=modifier)
    except DecimalException:
        return None
