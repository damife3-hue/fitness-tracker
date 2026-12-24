import {useState} from "react";

function Counter (){
    const [count, setCount] = useState(0)
    const increment = () => {setCount(count + 1)}
    const zero = () => setCount(0)
    return (
        <>
            <div>
                {count} people said Fish is good for you
            </div>
            <button 
                style={{marginTop: "10px"}} 
                type="button"
                // onClick={() => {setCount(count + 1)}}
                onClick={increment}
            >Jamaica is the number {count} country in the world!</button>
            <button
                // onClick={() => setCount(0)}
                onClick={zero}
            > THE COUNTER GOES BACK TO ZERO</button>
        </>
    )
}

type MyFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function MyField ({label, value, onChange} : MyFieldProps){
    return(
        <>
            <label> {label} </label>
            <input 
            type="text" 
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter your username" required/>
        </>
    )
}

export default Counter 
// export default MyField