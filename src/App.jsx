import {useState} from 'react';
import axios from "axios";
function App(){
  const [inputText,setInputText] = useState('');
  const[outputText,setOutputText] = useState('');
  const[targetLanguage,setTargetLanguage] = useState('ta');
  const translateText= async()=>{
    const response = await axios.post(
      'https://google-translate113.p.rapidapi.com/api/v1/translator/text',
      {
        from:"auto",
        to:targetLanguage,
        text:inputText
      },
      {headers:{
            'x-rapidapi-key': '434ad0edcdmshfb8d96220e7c6b5p138830jsnf4da0c5ce2b0',
            'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
            'Content-Type': 'application/json'

      }}
    );
    setOutputText(response.data.trans);

  };
  return(
    <div className="
  min-h-screen
  bg-gradient-to-r
  from-[#B0767B]
  via-[#BA9192]
  to-[#B0767B]
  p-6
  flex
  items-center
  justify-center
">
<div
  className="
    w-full
    max-w-9xl
    bg-[#E1C1C2]
    rounded-3xl
    overflow-hidden
  "
>      <header className="text-center">        <h1 className="text-7xl font-serif 
        font-semibold
        tracking-tight
        bg-gradient-to-r
        from-[#B0767B]
        via-[#BA9192]
        to-[#443025]
        bg-clip-text
        text-transparent
        ">
          Transcilla
        </h1>      
          <p
          className="
            mt-4
            text-xl
            italic
            font-serif
            text-[#B0767B]
            tracking-tight
            bg-gradient-to-r"
          >Lost in Translation?</p>
      </header>
      <main>
        <div  
        className="
        mt-6
        mx-auto
        max-w-6xl
        rounded-2xl
        bg-white/50
        backdrop-blur-md
        shadow-xl
        p-6
        ">
        <div className="flex gap-8
        rounded-2xl">
        <div className="flex-1 rounded-xl
        bg-white/50
        p-5
        ">
          <p className="mb-3 text-sm font-medium text-[#7C5D5E]">
          From
</p>
        <select 
        className="mt-4
        w-full
        rounded-xl
        border
        border-[#D8C3C8]
        bg-[#FAF6F5]
        p-3
        text-[#5A3735]
        outline-none
        focus:border-[#B0767B]
        transition-all">
          <option value="en">English</option>
<option value="hi">Hindi</option>
<option value="ta">Tamil</option>
<option value="te">Telugu</option>
<option value="ml">Malayalam</option>
<option value="kn">Kannada</option>
<option value="bn">Bengali</option>
<option value="mr">Marathi</option>
<option value="gu">Gujarati</option>
<option value="pa">Punjabi</option>
<option value="ur">Urdu</option>

<option value="ar">Arabic</option>
<option value="zh-CN">Chinese (Simplified)</option>
<option value="zh-TW">Chinese (Traditional)</option>
<option value="ja">Japanese</option>
<option value="ko">Korean</option>

<option value="fr">French</option>
<option value="es">Spanish</option>
<option value="de">German</option>
<option value="it">Italian</option>
<option value="pt">Portuguese</option>
<option value="ru">Russian</option>
<option value="nl">Dutch</option>
<option value="tr">Turkish</option>
<option value="pl">Polish</option>
<option value="uk">Ukrainian</option>
<option value="el">Greek</option>

<option value="id">Indonesian</option>
<option value="ms">Malay</option>
<option value="th">Thai</option>
<option value="vi">Vietnamese</option>
<option value="tl">Filipino</option>

<option value="fa">Persian</option>
<option value="he">Hebrew</option>
<option value="sw">Swahili</option>
<option value="am">Amharic</option>
<option value="ne">Nepali</option>
<option value="si">Sinhala</option>
          </select>
          <textarea value={inputText} onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter text to translate"
            className="w-full
            h-60
            resize-none
            rounded-xl
            border
            border-[#D8C3C8]
            bg-[#FAF6F5]
            p-5
            text-[#443025]
            placeholder:text-[#B79A9D]
            outline-none
            focus:border-[#B0767B]
            focus:ring-2
            focus:ring-[#D8B6C1]
            transition-all
            duration-300
"></textarea>

        </div>
        <div className="flex-1
        rounded-xl
        bg-white/50
        p-5">
          <p className="mb-3 text-sm font-medium text-[#7C5D5E]" >
            To
          </p>
           <select value={targetLanguage} onChange={(e)=>setTargetLanguage(e.target.value)}
          className="mt-4
          rounded-xl
          w-full
          border
          border-[#D8C3C8]
          bg-[#FAF6F5]
          p-3
          text-[#5A3735]
          outline-none
          focus:border-[#B0767B]
          transition-all" >
          <option value="en">English</option>
<option value="hi">Hindi</option>
<option value="ta">Tamil</option>
<option value="te">Telugu</option>
<option value="ml">Malayalam</option>
<option value="kn">Kannada</option>
<option value="bn">Bengali</option>
<option value="mr">Marathi</option>
<option value="gu">Gujarati</option>
<option value="pa">Punjabi</option>
<option value="ur">Urdu</option>

<option value="ar">Arabic</option>
<option value="zh-CN">Chinese (Simplified)</option>
<option value="zh-TW">Chinese (Traditional)</option>
<option value="ja">Japanese</option>
<option value="ko">Korean</option>

<option value="fr">French</option>
<option value="es">Spanish</option>
<option value="de">German</option>
<option value="it">Italian</option>
<option value="pt">Portuguese</option>
<option value="ru">Russian</option>
<option value="nl">Dutch</option>
<option value="tr">Turkish</option>
<option value="pl">Polish</option>
<option value="uk">Ukrainian</option>
<option value="el">Greek</option>

<option value="id">Indonesian</option>
<option value="ms">Malay</option>
<option value="th">Thai</option>
<option value="vi">Vietnamese</option>
<option value="tl">Filipino</option>

<option value="fa">Persian</option>
<option value="he">Hebrew</option>
<option value="sw">Swahili</option>
<option value="am">Amharic</option>
<option value="ne">Nepali</option>
<option value="si">Sinhala</option>
        </select>
          <textarea readOnly value={outputText} onChange={(e)=>setOutputText(e.target.value)} placeholder="Translated text will appear here"
            className="w-full
            h-60
            resize-none
            rounded-xl
            border
            border-[#D8C3C8]
            bg-[#FAF6F5]
            p-5
            text-[#443025]
            placeholder:text-[#B79A9D]
            outline-none
            focus:border-[#B0767B]
            focus:ring-2
            focus:ring-[#D8B6C1]
            transition-all
            duration-300
            "></textarea>
        </div>
        </div>
        <button
          onClick={translateText}
          className="
          mt-6
          w-full
          rounded-xl
          bg-[#B0767B]
          text-white
          py-4
          font-semibold
          hover:bg-[#9F544A]
          transition
  "
>TRANSLATE</button>
      </div>
      </main>
        </div>
    </div>
  );
}
export default App;