import Link from 'next/link';
import { memo } from 'react';

const Payment = () => {
  return (
    <div>
      <Link href={"payments/all"}>All</Link>
      <Link href={"payments/paid"}>Paid</Link>
      <Link href={"payments/unpaid"}>Unpaid</Link>
    </div>
  );
};

export default memo(Payment);