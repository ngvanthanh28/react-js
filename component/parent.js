import Child from "./child";
import React, {useState} from "react";

const Parent = () => {
    const [count, setCount] = useState(0);
    const userName = "Nguyễn Văn Thành";

    return (
        <div>
            <Child count={count} userName={userName} />
            <button onclick={() => setCount(count+1)}>+</button>
            <button onclick={() => setCount(count-1)}>-</button>
        </div>
    )

}

export default Parent;