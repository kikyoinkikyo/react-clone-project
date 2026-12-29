import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

function ScrollToTop() {
  const { key } = useLocation(); // 옮겨 갈 때마다 바뀌는 값
  const navigationType = useNavigationType(); // 'POP' = 뒤로·앞으로 가기, 새로고침

  useEffect(() => {
    if (navigationType === "POP") return;
    window.scrollTo(0, 0);
  }, [key, navigationType]);

  return null;
}

export default ScrollToTop;
