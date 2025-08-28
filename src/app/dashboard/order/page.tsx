import Link from 'next/link';
import { memo } from 'react';

const Order = () => {
  return (
    <div className="Page">
      <Link href={"/dashboard/order/all"}>All</Link>
      <Link href={"/dashboard/order/other"}>other</Link>
    </div>
  );
};

export default memo(Order);