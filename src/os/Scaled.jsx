// 안쪽을 scale배로 줄여 그리는 상자. 안쪽은 1/scale배 크기로 잡아서 줄인 뒤 딱 맞게 채운다.
export function Scaled({ scale, children }) {
  return (
    <div className="scaled">
      <div className="scaled-inner" style={{ width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}
