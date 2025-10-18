import React from 'react';
import Decoration1 from './Decoration1';
import Decoration2 from './Decoration2';
import Decoration3 from './Decoration3';
import Decoration4 from './Decoration4';

const decorations: Record<string, () => React.JSX.Element> = {
  decoration1: Decoration1,
  decoration2: Decoration2,
  decoration3: Decoration3,
  decoration4: Decoration4,
};

export default decorations;
