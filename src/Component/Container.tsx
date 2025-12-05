"use client";
import React, { useEffect, useState } from "react";
import ImageGroup from "./ImageGroup";
import { Data1,  Data3, error } from "../Data";
import ContentBox from "./ContentBox";

function Container() {
  const [active, SetActive] = useState(Data3);
  const [selectBig, SetSelectBig] = useState(active[0]);
  const [count, SetCount] = useState(active[0]);
  const [attempts, setAttempts] = useState(0);
  const MAX = 3;

  useEffect(() => {
    let hasError = active.some((e) => e.error === true);
    if (!hasError) return;
    if (attempts >= MAX) {
      SetSelectBig(error);
      return;
    }
    console.log(attempts)
    const t = setTimeout(() => {
      SetActive(Data3);
      if(attempts==2)
        SetActive(Data1);
      setAttempts((a) => a + 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [selectBig, active, attempts]);
  useEffect(() => {
    let hasError = active.some((e) => e.error === true);
    if (!hasError) {
      SetSelectBig(active[0]);
    } else {
      SetSelectBig(error);
    }
  }, [active]);

  return (
    <div className="w-[600px] h-auto py-8 px-4 bg-black flex justify-between items-center">
      <div className="flex justify-start gap-4 w-full h-full">
        <ImageGroup SetCount={SetCount} active={active} />
        <ContentBox count={count} />
      </div>

      <div className="px-2">
        <img
          width="100"
          height="100"
          className="rounded-full"
          src={selectBig?.src}
          alt=""
        />
      </div>
    </div>
  );
}

export default Container;
