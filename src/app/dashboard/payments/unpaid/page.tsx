import { memo } from 'react';

const unpaid = () => {
  return (
    <div>
      <h2>Un paid</h2>
    </div>
  );
};

export default memo(unpaid);