/**
 * UK to US Shoe Size Conversion Chart
 * Covers UK sizes 1–15 for Men's and Women's
 */

export const ukToUsChart = {
  // UK size → US sizes { men, women }
  1:  { men: '2',    women: '3'    },
  1.5:{ men: '2.5',  women: '3.5'  },
  2:  { men: '3',    women: '4'    },
  2.5:{ men: '3.5',  women: '4.5'  },
  3:  { men: '4',    women: '5'    },
  3.5:{ men: '4.5',  women: '5.5'  },
  4:  { men: '5',    women: '6'    },
  4.5:{ men: '5.5',  women: '6.5'  },
  5:  { men: '6',    women: '7'    },
  5.5:{ men: '6.5',  women: '7.5'  },
  6:  { men: '7',    women: '8'    },
  6.5:{ men: '7.5',  women: '8.5'  },
  7:  { men: '8',    women: '9'    },
  7.5:{ men: '8.5',  women: '9.5'  },
  8:  { men: '9',    women: '10'   },
  8.5:{ men: '9.5',  women: '10.5' },
  9:  { men: '10',   women: '11'   },
  9.5:{ men: '10.5', women: '11.5' },
  10: { men: '11',   women: '12'   },
  10.5:{ men: '11.5',women: '12.5' },
  11: { men: '12',   women: '13'   },
  11.5:{ men: '12.5',women: '13.5' },
  12: { men: '13',   women: '14'   },
  12.5:{ men: '13.5',women: '14.5' },
  13: { men: '14',   women: '15'   },
  13.5:{ men: '14.5',women: '15.5' },
  14: { men: '15',   women: '16'   },
  15: { men: '16',   women: '17'   },
}

/**
 * Get US size from UK size and gender
 * @param {number|string} ukSize
 * @param {string} gender - 'men' | 'women' | 'kids' | 'unisex'
 * @returns {string} US size or '—' if not found
 */
export function getUsSize(ukSize, gender = 'men') {
  const key = parseFloat(ukSize)
  const entry = ukToUsChart[key]
  if (!entry) return '—'
  if (gender === 'women') return entry.women
  return entry.men // default to men's for kids/unisex
}

/**
 * Generate an array of UK sizes for the dropdown
 * Returns half-sizes from 3 to 15
 */
export function getUkSizeOptions() {
  const sizes = []
  for (let i = 3; i <= 15; i += 0.5) {
    sizes.push(i % 1 === 0 ? String(i) : String(i))
  }
  return sizes
}
