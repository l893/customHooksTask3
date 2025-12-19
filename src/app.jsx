import { useHover } from './hooks';

export const App = () => {
  const { hovered, ref } = useHover({
    delayEnter: 50,
    delayLeave: 50,
  });

  return (
    <>
      <div
        ref={ref}
        style={{
          padding: '20px',
          border: '1px solid #ccc',
          backgroundColor: hovered ? '#f0f0f0' : '#fff',
          transition: 'background-color 0.3s ease',
        }}
      >
        {hovered ? 'На меня навели мышку' : 'Наведи мышкой на меня'}
      </div>
    </>
  );
};
