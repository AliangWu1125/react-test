// import React, { useState } from "react";
// import Button from "@mui/material/Button";
// import ButtonGroup from "@mui/material/ButtonGroup";

// export default function CounterButtons() {
//   const [count, setCount] = useState(0);
//   const [disabled, setDisabled] = useState(false);

//   const handleClick = () => setCount(count + 1);
//   const handleClear = () => setCount(0);
//   const handleToggle = () => setDisabled(!disabled);

//   return (
//     <div>
//       <ButtonGroup
//         orientation="vertical"
//         sx={{
//           "& .MuiButton-root": {
//             minWidth: "150px",
//             padding: "10px 0",
//           },
//         }}
//       >
//         <Button onClick={handleClick} disabled={disabled}>
//           CLICK:{count}
//         </Button>
//         <Button onClick={handleClear}>CLEAR</Button>
//         <Button onClick={handleToggle}>{disabled ? "ABLE" : "DISABLE"}</Button>
//       </ButtonGroup>
//     </div>
//   );
// }
  // const [count, setCount] = useState(0);
  //   const [isClickDisabled, setIsClickDisabled] = useState(false);
import React from "react";
import { Button } from "@mui/material";
import ButtonGroup from "@mui/material/ButtonGroup";
import { useSelector, useDispatch } from "react-redux";
import { increment, clear, toggle } from "../store/counterSlice";
export default function CounterButtons() {


  const { count, isClickDisabled } = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const handleClick = () => dispatch(increment());

  const handleClear = () => dispatch(clear());

  const handleToggle = () => dispatch(toggle());
  return (
    <div>
      <ButtonGroup
        orientation="vertical"
        sx={{
          "& .MuiButton-root": {
            minWidth: "150px",
            padding: "10px 0",
          },
        }}
      >
        <Button onClick={handleClick} disabled={isClickDisabled}>
          CLICK:{count}
        </Button>
        <Button onClick={handleClear}>CLEAR</Button>
        <Button onClick={handleToggle}>
          {isClickDisabled ? "ABLE" : "DISABLE"}
        </Button>
      </ButtonGroup>
    </div>
  );
}
