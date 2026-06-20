import React,{useState} from 'react'

export default function TextForm(props) {
    const handleupclick=()=>{

        console.log("CLICKED")
       // let newtext=text.toUpperCase();
       let newtext=text.toLocaleUpperCase()
        setText(newtext)
                props.showAlert("converted to uppercase","success")

    }
      const handleloclick=()=>{

        console.log("CLICKED")
       // let newtext=text.toUpperCase();
       let newtext=text.toLowerCase()
        setText(newtext)
        props.showAlert("converted to lowercase","success")
    }
     const handleclearclick=()=>{

        console.log("CLICKED")
       // let newtext=text.toUpperCase();
       let newtext=" "
        setText(newtext)
    }
    const handlecopyclick=()=>{
let copy=document.getElementById("myBox")
copy.select();
navigator.clipboard.writeText(copy.value)

    }

    const handlespaceclick=()=>{
        let newtext=text.split(/[ ]+/)
        setText(newtext.join(" "))

    }
    const handlepasteclick= async()=>{
        let newtext=await navigator.clipboard.readText();

        setText(newtext)

    }
    const handleonchnage=(event)=>{

        //console.log("onchange");
        setText(event.target.value)
    }
    const[text,setText]=useState('');
   // setText('hello text here')
  return (
    <>
    <div style={{color:props.mode==='dark'?'white':'#042743'}}>
        <h1>{props.heading}</h1>
<div className="my-3">
  <textarea className="form-control" id="myBox" style={{backgroundColor:props.mode==='dark'?'grey':'white',color:props.mode==='dark'?'white':'#042743'}} onChange={handleonchnage}value={text}rows="9"></textarea>
</div>
<button className="btn btn-success mx-2" onClick={handleupclick}> convert to uppercase</button>
<button className="btn btn-success mx-2" onClick={handleloclick}> convert to lowercase</button>
<button className="btn btn-success mx-2" onClick={handleclearclick}> clear text</button>

<button className="btn btn-success mx-2" onClick={handlecopyclick}> copy text</button>
<button className="btn btn-success mx-2" onClick={handlespaceclick}> remove extra spaces</button>
<button className="btn btn-success mx-2" onClick={handlepasteclick}> paste</button>

</div>

<div className="container" style={{color:props.mode==='dark'?'white':'#042743'}}>
<h1>Your Text Sammary</h1>
<p>{text.split(" ").length}words and {text.length } characters</p>
<p>{0.008*text.split(" ").length} minutes read</p>
<p>{text.length>0?text:"enter something in the textbot abouve preview here"}</p>
</div>
</>
  )
}
