import { fetcher } from '@/lib/coingecko.action'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import React from 'react'
import CandlestickChart from '../CandlestickChart'

const CoinOverview = async () => {

    const [coin, coinOHLCData] = await Promise.all([
        fetcher<CoinDetailsData>('coins/bitcoin'),
        fetcher<OHLCData[]>('coins/bitcoin/ohlc',{
            vs_currency: 'usd',
            days: 1,
        }),
    ])
    return (
      <div id="coin-overview">
        <CandlestickChart {...({ data: coinOHLCData, coinId: 'bitcoin' } as any)}>
            <div className="header pt-2">
            <Image src={coin.image.large} alt={coin.name} width={56} height={56} />
            <div className="info">
                <p>{coin.name}/{coin.symbol.toUpperCase()}</p>
                <h1>{formatCurrency(coin.market_data.current_price.usd)}</h1>
            </div>
            </div>

        </CandlestickChart>
      </div>
    )
}


export default CoinOverview
