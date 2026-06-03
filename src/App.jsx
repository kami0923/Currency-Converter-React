import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import useCurrencyInfo from './hooks/useCurrencyInfo'

import InputBox from './components/inputBox'

function App() {
  const[amount,setAmount]=useState(0);  // 1. state to hold the amount to be converted
  const[from,setFrom]=useState("usd");  // 2. state to hold the currency to convert from
  const[to,setTo]=useState("pkr");  // 3. state to hold the currency to convert to  
  const[convertedAmount,setConvertedAmount]=useState(0);  // 4. state to hold the converted amount

   const {currencyInfo}=useCurrencyInfo(from);  // 5. custom hook to fetch currency information based on the 'from' currency
   const options=Object.keys(currencyInfo || {});  // 6. get the available currency options from the fetched currency information  


    const swap=()=>{
    setFrom(to);  // 8. function to swap the 'from' and 'to' currencies
    setTo(from);  
    setConvertedAmount(amount); // 9. reset the converted amount to the original amount after swapping
    setAmount(convertedAmount); // 10. set the amount to the converted amount after swapping
   }

   const convert =()=>{
    setConvertedAmount(amount*currencyInfo[to]);  // 7. function to convert the amount using the exchange rate from the currency information
   }

  
  return (
    <div className='w-full h-screen flex items-center justify-center bg-cover
     bg-no-repeat'
     style={{backgroundImage: `url(https://images.pexels.com/photos/8369767/pexels-photo-8369767.jpeg?_gl=1*1h8jsau*_ga*MTI4Mjc4MjAzOS4xNzc5MjE4OTA0*_ga_8JE65Q40S6*czE3NzkyMTg5MDQkbzEkZzEkdDE3NzkyMTg5NjckajU4JGwwJGgw)`}}
     > 

    <div className="w-full">
      <div className="w-full max-w-md mx-auto border
      border-gray-60 rounded-lg p-5 backdrop-blur-sm
      bg-white/30">
        <form onSubmit={(e)=>{
          e.preventDefault();  // prevent the default form submission behavior
          convert();  // call the convert function to perform the currency conversion when the form is submitted

        }}>
          <div className='w-full mb-1'>
            <InputBox 
            lable="from"
            amount={amount}
            currencyOptions={options}
            onCurrencyChange={(currency)=> setFrom(currency)}
            onAmountChange={(amount)=> setAmount(amount)}
            selectedCurrency={from}  // pass the currently selected 'from' currency to the InputBox component 
            
            />  
          </div>
          <div className='relative w-full h-0.5'>
            <button
            className='absolute left-1/2 -translate-x-1/2
            -translate-y-1/2 border-2 border-white
              bg-blue-600 px-2 py-0.5 rounded-md text-white'
            onClick={swap}  // call the swap function to swap the 'from' and 'to' currencies when the button is clicked
            
            >Swap</button>
            
            </div>    

            <div className='w-full mb-1'>
            <InputBox 
            lable="to"
            currencyOptions={options}
            amount={convertedAmount}
            onCurrencyChange={(currency)=> setTo(currency)}
            selectedCurrency={to}
            amountDisabled={true}
      
            />  
          </div>
          <button
          type='submit'
          className='w-full bg-blue-600 rounded-lg px-4 py-3
           text-white'
          >Convert {from.toUpperCase()} to {to.toUpperCase()}</button>

        </form>
      </div>
    </div>

    </div>
    
  )
}

export default App
