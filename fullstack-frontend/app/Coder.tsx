import React, { useEffect } from "react";
import { coderController } from "./api/controllers/common-coder";


const Coder = () => {
    const [value, setValue] = React.useState('');
    const [text, setText] = React.useState("");

    const [letter, setLetter] = React.useState([]);
    const [num, setNum] = React.useState([]);

    useEffect(() => {
        coderController.newStr('привет')
            .then((response: any) => {
                console.log(response.data);
            })
    }, []);

    // let str = "станислав олегович хочет такую штуку!"




    return <div
    style={{
        display: "flex",
        justifyContent: "space-around"
        
    }}>
        <div
        style={{
            display: "flex",
            flexDirection:"column"
        }}>
            <input style={{
                width: "800px"
            }}
                value={value}
            />
            <button onClick={coderController.newStr}
            >
                Закодируй
            </button>

        </div>

        <div style={{
            display:"flex",
            flexDirection:"column"
        }}>
            <input
            style={{
                width: "800px"
            }}
                value={text}
            />
            <button>
                раскодируй
            </button>
        </div>
    </div>

}

export default Coder;