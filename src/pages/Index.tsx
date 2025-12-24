"use client";

import React from 'react';
import ChristmasCard from '@/components/ChristmasCard';
import { MadeWithDyad } from '@/components/made-with-dyad';

const Index = () => {
  return (
    <div className="min-h-screen">
      <ChristmasCard />
      <MadeWithDyad />
    </div>
  );
};

export default Index;