/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

export const DropZone: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-stone-600 rounded-lg text-center p-8">
        <h2 className="text-2xl font-bold text-orange-400 mb-2">[ TerraLens Image Enhancer ]</h2>
        <p className="text-stone-300">Awaiting Terrain Data...</p>
        <p className="text-sm text-stone-400 mt-4">Drag & Drop a terrain image to begin rendering.</p>
    </div>
  );
};
