import { useState } from 'react';

const MANIFEST_URL = `${location.origin}/payment-manifest.json`;

function buypass(url: string) {
  if (!window.PaymentRequest)
    return alert(
      'Cannot be used because the browser does not support the Payment Request API'
    );

  new PaymentRequest(
    [
      {
        supportedMethods: MANIFEST_URL,
        data: {
          url: url,
        },
      },
    ],
    {
      total: {
        label: '_',
        amount: {
          value: '1',
          currency: 'USD',
        },
      },
    }
  ).show();
}

export default function App() {
  const [url, setUrl] = useState('https://google.com');

  return (
    <div className="min-h-screen bg-[#353535] text-white font-[Verdana,serif] p-[50px_5%] text-center relative">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-[700px] block border-5 border-[#93adff] px-5 py-[15px] mx-auto mt-[5px] mb-[5px] text-[25px] font-mono bg-inherit text-inherit rounded-[10px] transition-colors duration-250 focus:border-[#93ffa9] focus:outline-none"
      />

      <button
        onClick={() => buypass(url)}
        className="w-[700px] bg-[#93adff] text-[#222222] text-[20px] p-[30px] border-none rounded-[10px] no-underline font-bold cursor-pointer transition-colors duration-250 hover:bg-[#93ffa9]"
      >
        <span style={{ fontSize: '20px' }}>The Buypass</span>
      </button>

      <div className="text-sm absolute right-[10px] bottom-[10px]">
        <p className="my-5">
          <a
            href="https://github.com/reactor-coding/buypass"
            className="text-[#ff9393] hover:no-underline"
          >
            reactor-coding/buypass
          </a>{' '}
          (remixed{' '}
          <a
            href="https://github.com/bypassiwastaken/buypass"
            className="text-[#ff9393] hover:no-underline"
          >
            bypassiwastaken/buypass
          </a>
          )
        </p>
      </div>
    </div>
  );
}
