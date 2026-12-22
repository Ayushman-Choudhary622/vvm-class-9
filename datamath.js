window.MATH_9 = [
  {
    "id": 1,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Square Root Spiral (√2, √3, √4...)",
    "title": "Square Root Spiral (√2, √3, √4...)",
    "aim": "To construct a square-root spiral representing √(2), √(3), √(4), √(5), √(6), ... geometrically.",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 1,
      "title": "Square Root Spiral (Theodorus Spiral)",
      "unit": 1
    },
    "theory": [
      "In right-angled △ABC (right-angled at B), AB = 1 unit and BC = 1 unit. By Pythagoras theorem: AC² = AB² + BC² = 1² + 1² = 2, therefore AC = √(2) units.",
      "Next, draw CD = 1 unit perpendicular to AC. In right △ACD: AD² = AC² + CD² = (√(2))² + 1² = 2 + 1 = 3, therefore AD = √(3) units.",
      "Repeating this step with perpendicular legs of 1 unit each gives AE = √(4) = 2 units, AF = √(5) units, AG = √(6) units, and so on — forming the Spiral of Theodorus!"
    ],
    "formulas": [
      {
        "label": "Next Hypotenuse",
        "expr": "Hₙ = √(n + 1)  =  √(Hₙ₋₁² + 1²)"
      }
    ],
    "materials": [
      {
        "id": "mm9_1_0",
        "label": "To construct a square-root spiral. Coloured threads",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_2",
        "label": "drawing pins",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_3",
        "label": "nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_4",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_5",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_6",
        "label": "marker",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_7",
        "label": "a piece of plywood",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_1_0",
        "text": "Prepare To construct a square-root spiral. Coloured threads",
        "requires": "mm9_1_0"
      },
      {
        "id": "mc9_1_1",
        "text": "Prepare adhesive",
        "requires": "mm9_1_1"
      },
      {
        "id": "mc9_1_2",
        "text": "Prepare drawing pins",
        "requires": "mm9_1_2"
      },
      {
        "id": "mc9_1_3",
        "text": "Prepare nails",
        "requires": "mm9_1_3"
      },
      {
        "id": "mc9_1_4",
        "text": "Prepare geometry box",
        "requires": "mm9_1_4"
      },
      {
        "id": "mc9_1_5",
        "text": "Prepare sketch pens",
        "requires": "mm9_1_5"
      }
    ],
    "procedure": [
      "Make a straight slit on the top of one of the wooden strips. Fix another wooden strip on the slit perpendicular to the former strip with a screw at the bottom so that it can move freely along the slit .",
      "Paste one photocopy of the scale on each of these two strips",
      "Fix nails at a distance of 1 unit each, starting from 0, on both the strips as shown in the figure.",
      "Tie a thread at the nail at 0 on the horizontal strip."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 1",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Through this activity, existence of irrational numbers can be illustrated."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Through this activity, existence of irrational numbers can be illustrated."
    ],
    "examGuide": {
      "topics": [
        "Pythagoras Theorem",
        "Irrational numbers √n",
        "Perpendicular construction"
      ],
      "extraFormulas": [
        {
          "label": "Next Hypotenuse",
          "expr": "Hₙ = √(n + 1)  =  √(Hₙ₋₁² + 1²)"
        }
      ],
      "deepNotes": [
        "Start with base 1 unit and perpendicular 1 unit → hypotenuse √2. Keep raising a 1-unit perpendicular on each new hypotenuse to generate √3, √4 (=2), √5, √6... infinitely!",
        "Notice √4 = 2, √9 = 3, √16 = 4 land cleanly on rational integers — check your spiral length at those steps to verify zero construction drift!"
      ],
      "traps": [
        "Don't forget to keep the angle at EVERY step strictly 90° — even a 2° error accumulates rapidly by √10."
      ],
      "viva": [
        {
          "q": "In the spiral of Theodorus, what is the hypotenuse at the 8th right triangle?",
          "a": "√9 = 3 units (exact integer!)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 1.",
        "a": "Square Root Spiral (Theodorus Spiral)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Square Root Spiral (Theodorus Spiral)'.",
        "a": "Through this activity, existence of irrational numbers can be illustrated."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In the spiral of Theodorus, what is the hypotenuse at the 8th right triangle?",
        "a": "√9 = 3 units (exact integer!)."
      }
    ]
  },
  {
    "id": 2,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Represent √n on Number Line",
    "title": "Represent √n on Number Line",
    "aim": "Represent √n on Number Line",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 2,
      "title": "Represent √n on Number Line",
      "unit": 1
    },
    "theory": [
      "Take 1 unit on the horizontal scale and fix the perpendicular wooden strip at 1 by the screw at the bottom.",
      "Tie the other end of the thread to unit ‘1’ on the perpendicular strip.",
      "Remove the thread from unit ‘1’ on the perpendicular strip and place it on the horizontal strip to represent 2 on the horizontal strip . Similarly, to represent 3 , fix the perpendicular wooden strip at 2 and repeat the process as above. To represent a , a > 1, fix the perpendicular scale at –1 a and proceed as above to get a ."
    ],
    "formulas": [
      {
        "label": "Quick Split",
        "expr": "√5 = √(2² + 1²)  |  √10 = √(3² + 1²)  |  √13 = √(3² + 2²)"
      }
    ],
    "materials": [
      {
        "id": "mm9_2_0",
        "label": "To represent some irrational numbers on the number line. Two cuboidal wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_1",
        "label": "thread",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_2",
        "label": "nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_3",
        "label": "hammer",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_4",
        "label": "two photo copies of a scale",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_5",
        "label": "a screw with nut",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_6",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_7",
        "label": "cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_2_0",
        "text": "Prepare To represent some irrational numbers on the number line. Two cuboidal wooden strips",
        "requires": "mm9_2_0"
      },
      {
        "id": "mc9_2_1",
        "text": "Prepare thread",
        "requires": "mm9_2_1"
      },
      {
        "id": "mc9_2_2",
        "text": "Prepare nails",
        "requires": "mm9_2_2"
      },
      {
        "id": "mc9_2_3",
        "text": "Prepare hammer",
        "requires": "mm9_2_3"
      },
      {
        "id": "mc9_2_4",
        "text": "Prepare two photo copies of a scale",
        "requires": "mm9_2_4"
      },
      {
        "id": "mc9_2_5",
        "text": "Prepare a screw with nut",
        "requires": "mm9_2_5"
      }
    ],
    "procedure": [
      "Cut out a square of side length a units from a drawing sheet/cardboard and name it as square ABCD .",
      "Cut out another square of length b units from a drawing sheet/cardboard and name it as square CHGF ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 2",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The activity may help in representing some\nirrational numbers such as 2 , \n3 , \n4 ,\n5 , \n6 , \n7 , .... on the number line."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "You may also find a such as\n13 by fixing the perpendicular\nstrip at 3 on the horizontal strip\nand tying the other end of thread\nat 2 on the vertical strip."
    ],
    "applications": [
      "The activity may help in representing some\nirrational numbers such as 2 , \n3 , \n4 ,\n5 , \n6 , \n7 , .... on the number line."
    ],
    "examGuide": {
      "topics": [
        "Pythagoras split n = a² + b²",
        "Compass arc transfer"
      ],
      "extraFormulas": [
        {
          "label": "Quick Split",
          "expr": "√5 = √(2² + 1²)  |  √10 = √(3² + 1²)  |  √13 = √(3² + 2²)"
        }
      ],
      "deepNotes": [
        "Any non-square integer can be constructed directly in ONE step by writing it as a sum of squares (e.g. √5 = √(2²+1²)) or using a semicircle of diameter (n + 1) with perpendicular at distance n!"
      ],
      "traps": [
        "Always transfer the compass arc centered at the origin O(0, 0), NOT at the base point."
      ],
      "viva": [
        {
          "q": "How do you construct √29 in a single right triangle?",
          "a": "Base = 5, perpendicular = 2 → √(5² + 2²) = √29."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 2.",
        "a": "Represent √n on Number Line"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Represent √n on Number Line'.",
        "a": "The activity may help in representing some\nirrational numbers such as 2 , \n3 , \n4 ,\n5 , \n6 , \n7 , .... on the number line."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How do you construct √29 in a single right triangle?",
        "a": "Base = 5, perpendicular = 2 → √(5² + 2²) = √29."
      }
    ]
  },
  {
    "id": 3,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: (a + b)²",
    "title": "Identity: (a + b)²",
    "aim": "Algebraic Identity (a+b)²",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 3,
      "title": "Algebraic Identity (a+b)²",
      "unit": 1
    },
    "theory": [
      "Algebraic Identity (a+b)²"
    ],
    "formulas": [
      {
        "label": "Identity",
        "expr": "(a + b)² = a² + 2ab + b²"
      }
    ],
    "materials": [
      {
        "id": "mm9_3_0",
        "label": "To verify the algebraic identity : (a + b)2 = a2 + 2ab + b2 Drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_1",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_2",
        "label": "cello- tape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_3",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_4",
        "label": "cutter and ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_3_0",
        "text": "Prepare To verify the algebraic identity : (a + b)2 = a2 + 2ab + b2 Drawing sheet",
        "requires": "mm9_3_0"
      },
      {
        "id": "mc9_3_1",
        "text": "Prepare cardboard",
        "requires": "mm9_3_1"
      },
      {
        "id": "mc9_3_2",
        "text": "Prepare cello- tape",
        "requires": "mm9_3_2"
      },
      {
        "id": "mc9_3_3",
        "text": "Prepare coloured papers",
        "requires": "mm9_3_3"
      },
      {
        "id": "mc9_3_4",
        "text": "Prepare cutter and ruler",
        "requires": "mm9_3_4"
      }
    ],
    "procedure": [
      "Cut out a square ABCD of side a units from a drawing sheet/cardboard .",
      "Cut out a square EBHI of side b units (b < a) from a drawing sheet/cardboard .",
      "Cut out a rectangle GDCJ of length a units and breadth b units from a drawing sheet/cardboard .",
      "Cut out a rectangle IFJH of length a units and breadth b units from a drawing sheet/cardboard ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 3",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used for\n1. calculating the square of a number expressed as the sum of two convenient\nnumbers.\n2. simplifications/factorisation of some algebraic expressions.\n\n20\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used for\n1. calculating the square of a number expressed as the sum of two convenient\nnumbers.\n2. simplifications/factorisation of some algebraic expressions.\n\n20\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Geometric area proof",
        "Binomial expansion"
      ],
      "extraFormulas": [
        {
          "label": "Identity",
          "expr": "(a + b)² = a² + 2ab + b²"
        }
      ],
      "deepNotes": [
        "A square of side (a+b) splits cleanly into: one a×a square, one b×b square, and TWO identical a×b rectangles. Total area stays identical!"
      ],
      "traps": [
        "Common trap: (a + b)² ≠ a² + b² — never drop the middle 2ab term!"
      ],
      "viva": [
        {
          "q": "Use the identity to compute 103² mentally.",
          "a": "(100 + 3)² = 10000 + 600 + 9 = 10609."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 3.",
        "a": "Algebraic Identity (a+b)²"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Algebraic Identity (a+b)²'.",
        "a": "The identity may be used for\n1. calculating the square of a number expressed as the sum of two convenient\nnumbers.\n2. simplifications/factorisation of some algebraic expressions.\n\n20\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Use the identity to compute 103² mentally.",
        "a": "(100 + 3)² = 10000 + 600 + 9 = 10609."
      }
    ]
  },
  {
    "id": 4,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: (a − b)²",
    "title": "Identity: (a − b)²",
    "aim": "Maths Activity 4",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 4,
      "title": "Maths Activity 4",
      "unit": 1
    },
    "theory": [
      "According to figure 1, 2, 3, and 4, Area of square ABCD = a², Area of square EBHI = b² Area of rectangle GDCJ = ab, Area of rectangle IFJH = ab From , area of square AGFE = AG × GF = (a – b) (a – b) = (a – b)2 Now, area of square AGFE = Area of square ABCD + Area of square EBHI – Area of rectangle IFJH – Area of rectangle GDCJ = a² + b² – ab – ab = a² – 2ab + b² Here, area is in square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 4"
      }
    ],
    "materials": [
      {
        "id": "mm9_4_0",
        "label": "To verify the algebraic identity : (a – b)2 = a2 – 2ab + b2 Drawing sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_1",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_2",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_4",
        "label": "ruler and adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_4_0",
        "text": "Prepare To verify the algebraic identity : (a – b)2 = a2 – 2ab + b2 Drawing sheets",
        "requires": "mm9_4_0"
      },
      {
        "id": "mc9_4_1",
        "text": "Prepare cardboard",
        "requires": "mm9_4_1"
      },
      {
        "id": "mc9_4_2",
        "text": "Prepare coloured papers",
        "requires": "mm9_4_2"
      },
      {
        "id": "mc9_4_3",
        "text": "Prepare scissors",
        "requires": "mm9_4_3"
      },
      {
        "id": "mc9_4_4",
        "text": "Prepare ruler and adhesive",
        "requires": "mm9_4_4"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a coloured paper on it.",
      "Cut out one square ABCD of side a units from a drawing sheet .",
      "Cut out one square AEFG of side b units (b < a) from another drawing sheet ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 4",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used for\n1. calculating the square of a number expressed as a difference of two\nconvenient numbers.\n2. simplifying/factorisation of some algebraic expressions.\n22\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used for\n1. calculating the square of a number expressed as a difference of two\nconvenient numbers.\n2. simplifying/factorisation of some algebraic expressions.\n22\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 4"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 4?",
          "a": "Maths Activity 4"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 4.",
        "a": "Maths Activity 4"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 4'.",
        "a": "The identity may be used for\n1. calculating the square of a number expressed as a difference of two\nconvenient numbers.\n2. simplifying/factorisation of some algebraic expressions.\n22\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 4?",
        "a": "Maths Activity 4"
      }
    ]
  },
  {
    "id": 5,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: a² − b²",
    "title": "Identity: a² − b²",
    "aim": "Maths Activity 5",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 5,
      "title": "Maths Activity 5",
      "unit": 1
    },
    "theory": [
      "Area of square ABCD = a² Area of square AEFG = b² In , Area of square ABCD – Area of square AEFG = Area of trapezium EBCF + Area of trapezium GFCD = Area of rectangle EBGD []. = ED × DG Thus, a² – b² = (a+b) (a–b) Here, area is in square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 5"
      }
    ],
    "materials": [
      {
        "id": "mm9_5_0",
        "label": "To verify the algebraic identity : a2 – b2 = (a + b)(a – b) Drawing sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_1",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_2",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_4",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_5",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_6",
        "label": "transparent sheet and adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_5_0",
        "text": "Prepare To verify the algebraic identity : a2 – b2 = (a + b)(a – b) Drawing sheets",
        "requires": "mm9_5_0"
      },
      {
        "id": "mc9_5_1",
        "text": "Prepare cardboard",
        "requires": "mm9_5_1"
      },
      {
        "id": "mc9_5_2",
        "text": "Prepare coloured papers",
        "requires": "mm9_5_2"
      },
      {
        "id": "mc9_5_3",
        "text": "Prepare scissors",
        "requires": "mm9_5_3"
      },
      {
        "id": "mc9_5_4",
        "text": "Prepare sketch pen",
        "requires": "mm9_5_4"
      },
      {
        "id": "mc9_5_5",
        "text": "Prepare ruler",
        "requires": "mm9_5_5"
      }
    ],
    "procedure": [
      "Take a hardboard of a convenient size and paste a white paper on it.",
      "Cut out a square of side a units from a coloured paper .",
      "Cut out a square of side b units from a coloured paper .",
      "Cut out a square of side c units from a coloured paper .",
      "Cut out two rectangles of dimensions a× b, two rectangles of dimensions b × c and two rectangles of dimensions c × a square units from a coloured paper ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 5",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used for\n1. difference of two squares\n2. some products involving two numbers\n3. simplification and factorisation of algebraic expressions."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used for\n1. difference of two squares\n2. some products involving two numbers\n3. simplification and factorisation of algebraic expressions."
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 5"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 5?",
          "a": "Maths Activity 5"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 5.",
        "a": "Maths Activity 5"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 5'.",
        "a": "The identity may be used for\n1. difference of two squares\n2. some products involving two numbers\n3. simplification and factorisation of algebraic expressions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 5?",
        "a": "Maths Activity 5"
      }
    ]
  },
  {
    "id": 6,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: (a + b + c)²",
    "title": "Identity: (a + b + c)²",
    "aim": "Maths Activity 6",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 6,
      "title": "Maths Activity 6",
      "unit": 1
    },
    "theory": [
      "From the arrangement of squares and rectangles in , a square ABCD is obtained whose side is (a+b+c) units. Area of square ABCD = (a+b+c)2 . Therefore, (a+b+c)2 = sum of all the squares and rectangles shown in to . = a² + ab + ac + ab + b² + bc + ac + bc + c² = a² + b² + c² + 2ab + 2bc + 2ca Here, area is in square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 6"
      }
    ],
    "materials": [
      {
        "id": "mm9_6_0",
        "label": "To verify the algebraic identity : (a+b+c)2 = a2 + b2 + c2 + 2ab + 2bc + 2ca Hardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_6_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_6_2",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_6_3",
        "label": "white paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_6_0",
        "text": "Prepare To verify the algebraic identity : (a+b+c)2 = a2 + b2 + c2 + 2ab + 2bc + 2ca Hardboard",
        "requires": "mm9_6_0"
      },
      {
        "id": "mc9_6_1",
        "text": "Prepare adhesive",
        "requires": "mm9_6_1"
      },
      {
        "id": "mc9_6_2",
        "text": "Prepare coloured papers",
        "requires": "mm9_6_2"
      },
      {
        "id": "mc9_6_3",
        "text": "Prepare white paper",
        "requires": "mm9_6_3"
      }
    ],
    "procedure": [
      "Make a cube of side a units and one more cube of side b units (b < a), using acrylic sheet and cello-tape/adhesive [see and ].",
      "Similarly, make three cuboids of dimensions a×a×b and three cuboids of dimensions a×b×b [see and ]."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 6",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used for\n1. simiplification/factorisation of algebraic expressions\n2. calculating the square of a number expressed as a sum of three convenient\nnumbers."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used for\n1. simiplification/factorisation of algebraic expressions\n2. calculating the square of a number expressed as a sum of three convenient\nnumbers."
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 6"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 6?",
          "a": "Maths Activity 6"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 6.",
        "a": "Maths Activity 6"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 6'.",
        "a": "The identity may be used for\n1. simiplification/factorisation of algebraic expressions\n2. calculating the square of a number expressed as a sum of three convenient\nnumbers."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 6?",
        "a": "Maths Activity 6"
      }
    ]
  },
  {
    "id": 7,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: (a + b)³",
    "title": "Identity: (a + b)³",
    "aim": "Maths Activity 7",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 7,
      "title": "Maths Activity 7",
      "unit": 1
    },
    "theory": [
      "Volume of the cube of side a = a×a×a = a3, volume of the cube of side b = b3 Volume of the cuboid of dimensions a×a×b = a2b, volume of three such cuboids = 3a2b Volume of the cuboid of dimensions a×b×b = ab2, volume of three such cuboids = 3ab2 Solid figure obtained in is a cube of side (a + b) Its volume = (a + b)3 Therefore, (a+b)3 = a3 + b3 + 3a2b + 3ab2 Here, volume is in cubic units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 7"
      }
    ],
    "materials": [
      {
        "id": "mm9_7_0",
        "label": "To verify the algebraic identity : (a+b)3 = a3 + b3 + 3a2b + 3ab2 Acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_1",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_2",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_3",
        "label": "saw",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_4",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_5",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_6",
        "label": "Cello-tape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_7_0",
        "text": "Prepare To verify the algebraic identity : (a+b)3 = a3 + b3 + 3a2b + 3ab2 Acrylic sheet",
        "requires": "mm9_7_0"
      },
      {
        "id": "mc9_7_1",
        "text": "Prepare coloured papers",
        "requires": "mm9_7_1"
      },
      {
        "id": "mc9_7_2",
        "text": "Prepare glazed papers",
        "requires": "mm9_7_2"
      },
      {
        "id": "mc9_7_3",
        "text": "Prepare saw",
        "requires": "mm9_7_3"
      },
      {
        "id": "mc9_7_4",
        "text": "Prepare sketch pen",
        "requires": "mm9_7_4"
      },
      {
        "id": "mc9_7_5",
        "text": "Prepare adhesive",
        "requires": "mm9_7_5"
      }
    ],
    "procedure": [
      "Make a cube of side (a – b) units (a > b)using acrylic sheet and cellotape/ adhesive .",
      "Make three cuboids each of dimensions (a–b) × a × b and one cube of side b units using acrylic sheet and cellotape [see and ].",
      "Arrange the cubes and cuboids"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 7",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used for\n1. calculating cube of a number expressed as the sum of two convenient\nnumbers\n2. simplification and factorisation of algebraic expressions.\n\n30\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used for\n1. calculating cube of a number expressed as the sum of two convenient\nnumbers\n2. simplification and factorisation of algebraic expressions.\n\n30\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 7"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 7?",
          "a": "Maths Activity 7"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 7.",
        "a": "Maths Activity 7"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 7'.",
        "a": "The identity may be used for\n1. calculating cube of a number expressed as the sum of two convenient\nnumbers\n2. simplification and factorisation of algebraic expressions.\n\n30\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 7?",
        "a": "Maths Activity 7"
      }
    ]
  },
  {
    "id": 8,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: (a − b)³",
    "title": "Identity: (a − b)³",
    "aim": "Maths Activity 8",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 8,
      "title": "Maths Activity 8",
      "unit": 1
    },
    "theory": [
      "Volume of the cube of side (a – b) units in = (a– b)3 Volume of a cuboid in = (a–b) ab Volume of three cuboids in = 3 (a–b) ab Volume of the cube of side b in = b3 Volume of the solid in = (a–b)3 + (a–b) ab + (a–b) ab + (a – b) ab + b3 = (a–b)3 + 3(a–b) ab + b3 (1) Also, the solid obtained in is a cube of side a Therefore, its volume = a3 (2) From (1) and (2), (a–b)3 + 3(a–b) ab + b3 = a3 or (a–b)3 = a3 – b3 – 3ab (a–b). Here, volume is in cubic units. 32 Laboratory Manual"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 8"
      }
    ],
    "materials": [
      {
        "id": "mm9_8_0",
        "label": "To verify the algebraic identity: (a – b)3 = a3 – b3 – 3(a – b)ab Acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_1",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_2",
        "label": "saw",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_3",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_4",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_5",
        "label": "Cello- tape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_8_0",
        "text": "Prepare To verify the algebraic identity: (a – b)3 = a3 – b3 – 3(a – b)ab Acrylic sheet",
        "requires": "mm9_8_0"
      },
      {
        "id": "mc9_8_1",
        "text": "Prepare coloured papers",
        "requires": "mm9_8_1"
      },
      {
        "id": "mc9_8_2",
        "text": "Prepare saw",
        "requires": "mm9_8_2"
      },
      {
        "id": "mc9_8_3",
        "text": "Prepare sketch pens",
        "requires": "mm9_8_3"
      },
      {
        "id": "mc9_8_4",
        "text": "Prepare adhesive",
        "requires": "mm9_8_4"
      },
      {
        "id": "mc9_8_5",
        "text": "Prepare Cello- tape",
        "requires": "mm9_8_5"
      }
    ],
    "procedure": [
      "Make a cube of side a units and another cube of side b units as shown in and by using acrylic sheet and cellotape/adhesive.",
      "Make a cuboid of dimensions a × a × b .",
      "Make a cuboid of dimensions a × b × b .",
      "Arrange these cubes and cuboids"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 8",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used for\n1. calculating cube of a number\nexpressed as a difference of two\nconvenient numbers\n2. simplification and factorisation of\nalgebraic expressions."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "This identity can also be\nexpressed as :\n(a – b)3 = a3 – 3a2b + 3ab2 – b3."
    ],
    "applications": [
      "The identity may be used for\n1. calculating cube of a number\nexpressed as a difference of two\nconvenient numbers\n2. simplification and factorisation of\nalgebraic expressions."
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 8"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 8?",
          "a": "Maths Activity 8"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 8.",
        "a": "Maths Activity 8"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 8'.",
        "a": "The identity may be used for\n1. calculating cube of a number\nexpressed as a difference of two\nconvenient numbers\n2. simplification and factorisation of\nalgebraic expressions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 8?",
        "a": "Maths Activity 8"
      }
    ]
  },
  {
    "id": 9,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: a³ + b³",
    "title": "Identity: a³ + b³",
    "aim": "Maths Activity 9",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 9,
      "title": "Maths Activity 9",
      "unit": 1
    },
    "theory": [
      "Volume of cube in = a3 Volume of cube in = b3 Volume of cuboid in = a2b Volume of cuboid in = ab2 Volume of solid in = a3+b3 + a2b + ab2 = (a+b) (a² + b²) Removing cuboids of volumes a2b and ab2, i.e., ab (a + b) from solid obtained in , we get the solid in . Volume of solid in = a3 + b3. Therefore, a3 + b3 = (a+b) (a² + b²) – ab (a + b) = (a+b) (a² + b² – ab) Here, volumes are in cubic units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 9"
      }
    ],
    "materials": [
      {
        "id": "mm9_9_0",
        "label": "To verify the algebraic identity : a3 + b3 = (a + b) (a2 – ab + b2) Acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_1",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_2",
        "label": "saw",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_3",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_4",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_5",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_6",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_7",
        "label": "etc",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_9_0",
        "text": "Prepare To verify the algebraic identity : a3 + b3 = (a + b) (a2 – ab + b2) Acrylic sheet",
        "requires": "mm9_9_0"
      },
      {
        "id": "mc9_9_1",
        "text": "Prepare glazed papers",
        "requires": "mm9_9_1"
      },
      {
        "id": "mc9_9_2",
        "text": "Prepare saw",
        "requires": "mm9_9_2"
      },
      {
        "id": "mc9_9_3",
        "text": "Prepare adhesive",
        "requires": "mm9_9_3"
      },
      {
        "id": "mc9_9_4",
        "text": "Prepare cellotape",
        "requires": "mm9_9_4"
      },
      {
        "id": "mc9_9_5",
        "text": "Prepare coloured papers",
        "requires": "mm9_9_5"
      }
    ],
    "procedure": [
      "Make a cuboid of dimensions (a–b) × a × a (b < a), using acrylic sheet and cellotape/adhesive",
      "Make another cuboid of dimensions (a–b) × a × b, using acrylic sheet and cellotape/adhesive",
      "Make one more cuboid of dimensions (a–b) × b × b",
      "Make a cube of dimensions b × b × b using acrylic sheet"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 9",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used in simplification and factorisation of algebraic\nexpressions."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used in simplification and factorisation of algebraic\nexpressions."
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 9"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 9?",
          "a": "Maths Activity 9"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 9.",
        "a": "Maths Activity 9"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 9'.",
        "a": "The identity may be used in simplification and factorisation of algebraic\nexpressions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 9?",
        "a": "Maths Activity 9"
      }
    ]
  },
  {
    "id": 10,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Identity: a³ − b³",
    "title": "Identity: a³ − b³",
    "aim": "Maths Activity 10",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 10,
      "title": "Maths Activity 10",
      "unit": 1
    },
    "theory": [
      "Volume of cuboid in = (a–b) × a × a cubic units. Volume of cuboid in = (a–b) × a × b cubic units. Volume of cuboid in = (a–b) × b × b cubic units. Volume of cube in = b3 cubic units. Volume of solid in = a3 cubic units. Removing a cube of size b3 cubic units from the solid in , we obtain a solid Volume of solid in = (a–b) a² + (a–b) ab + (a–b) b² = (a–b) (a² + ab + b²) Therefore, a3 – b3 = (a – b)(a² + ab + b²)"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 10"
      }
    ],
    "materials": [
      {
        "id": "mm9_10_0",
        "label": "To verify the algebraic identity : a3 – b3 = (a – b)(a2 + ab + b2) Acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_1",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_2",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_4",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_5",
        "label": "cello- tape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_6",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_7",
        "label": "cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_10_0",
        "text": "Prepare To verify the algebraic identity : a3 – b3 = (a – b)(a2 + ab + b2) Acrylic sheet",
        "requires": "mm9_10_0"
      },
      {
        "id": "mc9_10_1",
        "text": "Prepare sketch pen",
        "requires": "mm9_10_1"
      },
      {
        "id": "mc9_10_2",
        "text": "Prepare glazed papers",
        "requires": "mm9_10_2"
      },
      {
        "id": "mc9_10_3",
        "text": "Prepare scissors",
        "requires": "mm9_10_3"
      },
      {
        "id": "mc9_10_4",
        "text": "Prepare adhesive",
        "requires": "mm9_10_4"
      },
      {
        "id": "mc9_10_5",
        "text": "Prepare cello- tape",
        "requires": "mm9_10_5"
      }
    ],
    "procedure": [
      "Maths Activity 10"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 10",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The identity may be used in simplification/factorisation of algebraic expressions."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The identity may be used in simplification/factorisation of algebraic expressions."
    ],
    "examGuide": {
      "topics": [
        "Numbers & Algebra",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 10"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 10?",
          "a": "Maths Activity 10"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 10.",
        "a": "Maths Activity 10"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 10'.",
        "a": "The identity may be used in simplification/factorisation of algebraic expressions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 10?",
        "a": "Maths Activity 10"
      }
    ]
  },
  {
    "id": 11,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Abscissa & Ordinate (Coordinates)",
    "title": "Abscissa & Ordinate (Coordinates)",
    "aim": "Maths Activity 11",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 11,
      "title": "Maths Activity 11",
      "unit": 2
    },
    "theory": [
      "Maths Activity 11"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 11"
      }
    ],
    "materials": [
      {
        "id": "mm9_11_0",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_11_1",
        "label": "graph paper with various given points",
        "kind": "apparatus"
      },
      {
        "id": "mm9_11_2",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_11_3",
        "label": "pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_11_0",
        "text": "Prepare white paper",
        "requires": "mm9_11_0"
      },
      {
        "id": "mc9_11_1",
        "text": "Prepare graph paper with various given points",
        "requires": "mm9_11_1"
      },
      {
        "id": "mc9_11_2",
        "text": "Prepare geometry box",
        "requires": "mm9_11_2"
      },
      {
        "id": "mc9_11_3",
        "text": "Prepare pen/pencil",
        "requires": "mm9_11_3"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Take a graph paper and paste it on the white paper.",
      "Draw two rectangular axes X′OX and Y′OY",
      "Plot the points A, B, C, ... with given coordinates (a, b), (c, d), (e, f), ..., respectively",
      "Join the points in a given order say A→B→C→D→.....→A ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 11",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity is helpful in locating the position\nof a particular city/place or country on map.\nPRECAUTION\nThe students should be careful\nwhile reading the coordinates,\notherwise the location of the\nobject will differ.\n40\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This activity is helpful in locating the position\nof a particular city/place or country on map.\nPRECAUTION\nThe students should be careful\nwhile reading the coordinates,\notherwise the location of the\nobject will differ.\n40\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 11"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 11?",
          "a": "Maths Activity 11"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 11.",
        "a": "Maths Activity 11"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 11'.",
        "a": "This activity is helpful in locating the position\nof a particular city/place or country on map.\nPRECAUTION\nThe students should be careful\nwhile reading the coordinates,\notherwise the location of the\nobject will differ.\n40\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 11?",
        "a": "Maths Activity 11"
      }
    ]
  },
  {
    "id": 12,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Hidden Picture by Plotting Points",
    "title": "Hidden Picture by Plotting Points",
    "aim": "Maths Activity 12",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 12,
      "title": "Maths Activity 12",
      "unit": 2
    },
    "theory": [
      "By joining the points as per given instructions, a ‘hidden’ picture of an ‘aeroplane’ is formed."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 12"
      }
    ],
    "materials": [
      {
        "id": "mm9_12_0",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_1",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_2",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_3",
        "label": "graph paper/squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_4",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_5",
        "label": "pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_12_0",
        "text": "Prepare white paper",
        "requires": "mm9_12_0"
      },
      {
        "id": "mc9_12_1",
        "text": "Prepare cutter",
        "requires": "mm9_12_1"
      },
      {
        "id": "mc9_12_2",
        "text": "Prepare adhesive",
        "requires": "mm9_12_2"
      },
      {
        "id": "mc9_12_3",
        "text": "Prepare graph paper/squared paper",
        "requires": "mm9_12_3"
      },
      {
        "id": "mc9_12_4",
        "text": "Prepare geometry box",
        "requires": "mm9_12_4"
      },
      {
        "id": "mc9_12_5",
        "text": "Prepare pencil",
        "requires": "mm9_12_5"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Paste a full protractor (0° to 360º) on the cardboard,",
      "Mark the centre of the protractor as O.",
      "Make a hole in the middle of each transparent strip containing two intersecting lines.",
      "Now fix both the strips at O by putting a nail"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 12",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity is useful in understanding the plotting of points in a cartesian plane\nwhich in turn may be useful in preparing the road maps, seating plan in the\nclassroom, etc.\n42\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This activity is useful in understanding the plotting of points in a cartesian plane\nwhich in turn may be useful in preparing the road maps, seating plan in the\nclassroom, etc.\n42\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 12"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 12?",
          "a": "Maths Activity 12"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 12.",
        "a": "Maths Activity 12"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 12'.",
        "a": "This activity is useful in understanding the plotting of points in a cartesian plane\nwhich in turn may be useful in preparing the road maps, seating plan in the\nclassroom, etc.\n42\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 12?",
        "a": "Maths Activity 12"
      }
    ]
  },
  {
    "id": 13,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Vertically Opposite Angles",
    "title": "Vertically Opposite Angles",
    "aim": "Maths Activity 13",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 13,
      "title": "Maths Activity 13",
      "unit": 2
    },
    "theory": [
      "Observe the adjacent angles and the vertically opposite angles formed in different positions of the strips.",
      "Compare vertically opposite angles formed by the two lines in the strips in different positions.",
      "Check the relationship between the vertically opposite angles.",
      "Check that the vertically opposite angles ∠AOD, ∠COB, ∠COA and ∠BOD are equal.",
      "Compare the pairs of adjacent angles and check that ∠COA + ∠DOA= 180º, etc.",
      "Find the sum of all the four angles formed at the point O and see that the sum is equal to 360º."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 13"
      }
    ],
    "materials": [
      {
        "id": "mm9_13_0",
        "label": "To verify experimentally that if two lines intersect",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_1",
        "label": "a full protractor",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_2",
        "label": "a nail",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_3",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_4",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_5",
        "label": "etc",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_13_0",
        "text": "Prepare To verify experimentally that if two lines intersect",
        "requires": "mm9_13_0"
      },
      {
        "id": "mc9_13_1",
        "text": "Prepare a full protractor",
        "requires": "mm9_13_1"
      },
      {
        "id": "mc9_13_2",
        "text": "Prepare a nail",
        "requires": "mm9_13_2"
      },
      {
        "id": "mc9_13_3",
        "text": "Prepare cardboard",
        "requires": "mm9_13_3"
      },
      {
        "id": "mc9_13_4",
        "text": "Prepare white paper",
        "requires": "mm9_13_4"
      },
      {
        "id": "mc9_13_5",
        "text": "Prepare etc",
        "requires": "mm9_13_5"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Make a pair of triangles ABC and DEF in which AB = DE, BC = EF, AC = DF on a glazed paper and cut them out .",
      "Make a pair of triangles GHI, JKL in which GH = JK, GI = JL, ∠G = ∠J on a glazed paper and cut them out ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 13",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "These properties are used in solving many geometrical problems.\n\n44\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "These properties are used in solving many geometrical problems.\n\n44\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 13"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 13?",
          "a": "Maths Activity 13"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 13.",
        "a": "Maths Activity 13"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 13'.",
        "a": "These properties are used in solving many geometrical problems.\n\n44\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 13?",
        "a": "Maths Activity 13"
      }
    ]
  },
  {
    "id": 14,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Parallel Lines & Transversal Angles",
    "title": "Parallel Lines & Transversal Angles",
    "aim": "Maths Activity 14",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 14,
      "title": "Maths Activity 14",
      "unit": 2
    },
    "theory": [
      "Superpose DABC on DDEF and see whether one triangle covers the other triangle or not by suitable arrangement. See that ∆ABC covers ∆DEF completely only under the correspondence A↔D, B↔E, C→F. So, ∆ABC ≅ ∆DEF, if AB = DE, BC = EF and AC = DF. This is SSS criterion for congruency. 46 Laboratory Manual",
      "Similarly, establish ∆GHI ≅ ∆JKL if GH = JK. ∠G = ∠J and GI = JL. This is SAS criterion for congruency.",
      "Establish ∆PQR ≅ ∆STU, if QR = TU, ∠Q = ∠T and ∠R = ∠U. This is ASA criterion for congruency.",
      "In the same way, ∆STU ≅ ∆LMN, if hypotenuse YZ = hypotenuse MN and XZ = LN. This is RHS criterion for right triangles."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 14"
      }
    ],
    "materials": [
      {
        "id": "mm9_14_0",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_1",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_2",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_3",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_4",
        "label": "pencil/sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_5",
        "label": "coloured glazed papers",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_14_0",
        "text": "Prepare scissors",
        "requires": "mm9_14_0"
      },
      {
        "id": "mc9_14_1",
        "text": "Prepare cutter",
        "requires": "mm9_14_1"
      },
      {
        "id": "mc9_14_2",
        "text": "Prepare white paper",
        "requires": "mm9_14_2"
      },
      {
        "id": "mc9_14_3",
        "text": "Prepare geometry box",
        "requires": "mm9_14_3"
      },
      {
        "id": "mc9_14_4",
        "text": "Prepare pencil/sketch pens",
        "requires": "mm9_14_4"
      },
      {
        "id": "mc9_14_5",
        "text": "Prepare coloured glazed papers",
        "requires": "mm9_14_5"
      }
    ],
    "procedure": [
      "Take a hardboard sheet of a convenient size and paste a white paper on it.",
      "Cut out a triangle from a drawing sheet, and paste it on the hardboard and name it as ∆ABC.",
      "Mark its three angles as shown in 4. Cut out the angles respectively equal to ∠A, ∠B and ∠C from a drawing sheet using tracing paper ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 14",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "These criteria are useful in solving a number of problems in geometry.\nThese criteria are also useful in solving some practical problems such as finding\nwidth of a river without crossing it.\n\n48\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "These criteria are useful in solving a number of problems in geometry.\nThese criteria are also useful in solving some practical problems such as finding\nwidth of a river without crossing it.\n\n48\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 14"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 14?",
          "a": "Maths Activity 14"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 14.",
        "a": "Maths Activity 14"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 14'.",
        "a": "These criteria are useful in solving a number of problems in geometry.\nThese criteria are also useful in solving some practical problems such as finding\nwidth of a river without crossing it.\n\n48\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 14?",
        "a": "Maths Activity 14"
      }
    ]
  },
  {
    "id": 15,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Angle Sum of a Triangle (180°)",
    "title": "Angle Sum of a Triangle (180°)",
    "aim": "Angle Sum Property of Triangle",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 15,
      "title": "Angle Sum Property of Triangle",
      "unit": 2
    },
    "theory": [
      "The three cut-outs of the three angles A, B and C placed adjacent to each other at a point form a line forming a straight angle = 180°. It shows that sum of the three angles of a triangle is 180º. Therefore, ∠A + ∠B + ∠C = 180°."
    ],
    "formulas": [
      {
        "label": "Triangle Sum",
        "expr": "∠A + ∠B + ∠C = 180°   |   Polygon sum = (n − 2) × 180°"
      }
    ],
    "materials": [
      {
        "id": "mm9_15_0",
        "label": "To verify that the sum of the angles of a triangle is 180º. Hardboard sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_1",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_2",
        "label": "sketch pens/pencils",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_3",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_4",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_5",
        "label": "tracing paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_6",
        "label": "drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_7",
        "label": "geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_15_0",
        "text": "Prepare To verify that the sum of the angles of a triangle is 180º. Hardboard sheet",
        "requires": "mm9_15_0"
      },
      {
        "id": "mc9_15_1",
        "text": "Prepare glazed papers",
        "requires": "mm9_15_1"
      },
      {
        "id": "mc9_15_2",
        "text": "Prepare sketch pens/pencils",
        "requires": "mm9_15_2"
      },
      {
        "id": "mc9_15_3",
        "text": "Prepare adhesive",
        "requires": "mm9_15_3"
      },
      {
        "id": "mc9_15_4",
        "text": "Prepare cutter",
        "requires": "mm9_15_4"
      },
      {
        "id": "mc9_15_5",
        "text": "Prepare tracing paper",
        "requires": "mm9_15_5"
      }
    ],
    "procedure": [
      "Take a hardboard sheet of a convenient size and paste a white paper on it.",
      "Cut out a triangle from a drawing sheet/glazed paper and name it as ∆ABC and paste it on the hardboard,",
      "Produce the side BC of the triangle to a point D"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 15",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result may be used in a number of geometrical problems such as to find the\nsum of the angles of a quadrilateral, pentagon, etc.\n50\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result may be used in a number of geometrical problems such as to find the\nsum of the angles of a quadrilateral, pentagon, etc.\n50\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Parallel line alternate angles",
        "Exterior angle theorem"
      ],
      "extraFormulas": [
        {
          "label": "Triangle Sum",
          "expr": "∠A + ∠B + ∠C = 180°   |   Polygon sum = (n − 2) × 180°"
        }
      ],
      "deepNotes": [
        "All three torn corners fit seamlessly onto one straight line (180°). This holds for ALL triangles in Euclidean flat geometry (NOT on curved spheres like Earth, where sums exceed 180°!)."
      ],
      "traps": [
        "For a regular n-gon, each interior angle = (n−2)×180°/n, and each exterior angle = 360°/n."
      ],
      "viva": [
        {
          "q": "Find the sum of interior angles of a hexagon (n = 6).",
          "a": "(6 − 2) × 180° = 720°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 15.",
        "a": "Angle Sum Property of Triangle"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Angle Sum Property of Triangle'.",
        "a": "This result may be used in a number of geometrical problems such as to find the\nsum of the angles of a quadrilateral, pentagon, etc.\n50\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the sum of interior angles of a hexagon (n = 6).",
        "a": "(6 − 2) × 180° = 720°."
      }
    ]
  },
  {
    "id": 16,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Exterior Angle Property of Triangle",
    "title": "Exterior Angle Property of Triangle",
    "aim": "Maths Activity 16",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 16,
      "title": "Maths Activity 16",
      "unit": 2
    },
    "theory": [
      "∠ACD is an exterior angle. ∠A and ∠B are its two interior opposite angles. ∠A and ∠B in are adjacent angles. From the , ∠ACD = ∠A + ∠B."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 16"
      }
    ],
    "materials": [
      {
        "id": "mm9_16_0",
        "label": "To verify exterior angle property of a triangle. Hardboard sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_2",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_3",
        "label": "sketch pens/pencils",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_4",
        "label": "drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_5",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_6",
        "label": "tracing paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_7",
        "label": "cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_16_0",
        "text": "Prepare To verify exterior angle property of a triangle. Hardboard sheet",
        "requires": "mm9_16_0"
      },
      {
        "id": "mc9_16_1",
        "text": "Prepare adhesive",
        "requires": "mm9_16_1"
      },
      {
        "id": "mc9_16_2",
        "text": "Prepare glazed papers",
        "requires": "mm9_16_2"
      },
      {
        "id": "mc9_16_3",
        "text": "Prepare sketch pens/pencils",
        "requires": "mm9_16_3"
      },
      {
        "id": "mc9_16_4",
        "text": "Prepare drawing sheet",
        "requires": "mm9_16_4"
      },
      {
        "id": "mc9_16_5",
        "text": "Prepare geometry box",
        "requires": "mm9_16_5"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard piece of a convenient size and paste a white paper on it.",
      "Cut out a quadrilateral ABCD from a drawing sheet and paste it on the cardboard .",
      "Make cut-outs of all the four angles of the quadrilateral with the help of a tracing paper"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 16",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This property is useful in solving many geometrical problems.\n\n52\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This property is useful in solving many geometrical problems.\n\n52\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 16"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 16?",
          "a": "Maths Activity 16"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 16.",
        "a": "Maths Activity 16"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 16'.",
        "a": "This property is useful in solving many geometrical problems.\n\n52\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 16?",
        "a": "Maths Activity 16"
      }
    ]
  },
  {
    "id": 17,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Angle Sum of a Quadrilateral (360°)",
    "title": "Angle Sum of a Quadrilateral (360°)",
    "aim": "Maths Activity 17",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 17,
      "title": "Maths Activity 17",
      "unit": 2
    },
    "theory": [
      "The vertex of each cut-out angle coincides at the point O.",
      "Such arrangement of cut-outs shows that the sum of the angles of a quadrilateral forms a complete angle and hence is equal to 360º."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 17"
      }
    ],
    "materials": [
      {
        "id": "mm9_17_0",
        "label": "To verify experimentally that the sum of the angles of a quadrilateral is 360º. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_1",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_2",
        "label": "coloured drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_3",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_4",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_5",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_6",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_7",
        "label": "tracing paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_17_0",
        "text": "Prepare To verify experimentally that the sum of the angles of a quadrilateral is 360º. Cardboard",
        "requires": "mm9_17_0"
      },
      {
        "id": "mc9_17_1",
        "text": "Prepare white paper",
        "requires": "mm9_17_1"
      },
      {
        "id": "mc9_17_2",
        "text": "Prepare coloured drawing sheet",
        "requires": "mm9_17_2"
      },
      {
        "id": "mc9_17_3",
        "text": "Prepare cutter",
        "requires": "mm9_17_3"
      },
      {
        "id": "mc9_17_4",
        "text": "Prepare adhesive",
        "requires": "mm9_17_4"
      },
      {
        "id": "mc9_17_5",
        "text": "Prepare geometry box",
        "requires": "mm9_17_5"
      }
    ],
    "procedure": [
      "Take a piece of cardboard of a convenient size and paste a white paper on it.",
      "Cut out a ∆ABC from a coloured paper and paste it on the cardboard .",
      "Measure the lengths of the sides of ∆ABC.",
      "Colour all the angles of the triangle ABC",
      "Make the cut-out of the angle opposite to the longest side using a tracing paper ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 17",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This property can be used in solving problems relating to special types of\nquadrilaterals, such as trapeziums, parallelograms, rhombuses, etc.\n54\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This property can be used in solving problems relating to special types of\nquadrilaterals, such as trapeziums, parallelograms, rhombuses, etc.\n54\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 17"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 17?",
          "a": "Maths Activity 17"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 17.",
        "a": "Maths Activity 17"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 17'.",
        "a": "This property can be used in solving problems relating to special types of\nquadrilaterals, such as trapeziums, parallelograms, rhombuses, etc.\n54\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 17?",
        "a": "Maths Activity 17"
      }
    ]
  },
  {
    "id": 18,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Parallelograms on Same Base",
    "title": "Parallelograms on Same Base",
    "aim": "Maths Activity 18",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 18,
      "title": "Maths Activity 18",
      "unit": 2
    },
    "theory": [
      "Take the cut-out angle and compare it with other two angles  ∠A is greater than both ∠B and ∠C. i.e., the angle opposite the longer side is greater than the angle opposite the other side."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 18"
      }
    ],
    "materials": [
      {
        "id": "mm9_18_0",
        "label": "To verify experimentally that in a triangle",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_1",
        "label": "the longer side has the greater angle opposite to it. Coloured paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_2",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_3",
        "label": "tracing paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_4",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_5",
        "label": "cardboard sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_6",
        "label": "sketch pens",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_18_0",
        "text": "Prepare To verify experimentally that in a triangle",
        "requires": "mm9_18_0"
      },
      {
        "id": "mc9_18_1",
        "text": "Prepare the longer side has the greater angle opposite to it. Coloured paper",
        "requires": "mm9_18_1"
      },
      {
        "id": "mc9_18_2",
        "text": "Prepare scissors",
        "requires": "mm9_18_2"
      },
      {
        "id": "mc9_18_3",
        "text": "Prepare tracing paper",
        "requires": "mm9_18_3"
      },
      {
        "id": "mc9_18_4",
        "text": "Prepare geometry box",
        "requires": "mm9_18_4"
      },
      {
        "id": "mc9_18_5",
        "text": "Prepare cardboard sheet",
        "requires": "mm9_18_5"
      }
    ],
    "procedure": [
      "Take a rectangular piece of plywood of convenient size and paste a graph paper on it.",
      "Fix two horizontal wooden strips on it parallel to each other ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 18",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The result may be used in solving different geometrical problems.\n56\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The result may be used in solving different geometrical problems.\n56\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 18"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 18?",
          "a": "Maths Activity 18"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 18.",
        "a": "Maths Activity 18"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 18'.",
        "a": "The result may be used in solving different geometrical problems.\n56\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 18?",
        "a": "Maths Activity 18"
      }
    ]
  },
  {
    "id": 19,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Parallelogram Diagonal Bisection",
    "title": "Parallelogram Diagonal Bisection",
    "aim": "Maths Activity 19",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 19,
      "title": "Maths Activity 19",
      "unit": 2
    },
    "theory": [
      "Put a string along A1, A², B8, B² which forms a parallelogram A1A2B8B2. By counting number of squares, find the area of this parallelogram.",
      "Keeping same base A1A2, make another parallelogram A1A2B9B3 and find the area of this parallelogram by counting the squares.",
      "Area of parallelogram in Step 1 = Area of parallelogram in Step 2."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 19"
      }
    ],
    "materials": [
      {
        "id": "mm9_19_0",
        "label": "two wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_19_1",
        "label": "nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_19_2",
        "label": "elastic strings",
        "kind": "apparatus"
      },
      {
        "id": "mm9_19_3",
        "label": "graph paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_19_0",
        "text": "Prepare two wooden strips",
        "requires": "mm9_19_0"
      },
      {
        "id": "mc9_19_1",
        "text": "Prepare nails",
        "requires": "mm9_19_1"
      },
      {
        "id": "mc9_19_2",
        "text": "Prepare elastic strings",
        "requires": "mm9_19_2"
      },
      {
        "id": "mc9_19_3",
        "text": "Prepare graph paper",
        "requires": "mm9_19_3"
      }
    ],
    "procedure": [
      "Cut a rectangular plywood of a convenient size.",
      "Paste a graph paper on it.",
      "Fix any two horizontal wooden strips on it which are parallel to each other.",
      "Fix two points A and B on the paper along the first strip (base strip).",
      "Fix a pin at a point, say at C, on the second strip.",
      "Join C to A and B"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 19",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result helps in solving various\ngeometrical problems. It also helps in\nderiving the formula for the area of a\nparalleogram."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "In finding the area of a\nparallelogram, by counting\nsquares, find the number of\ncomplete squares, half squares,\nmore than half squares. Less than\nhalf squares may be ignored.\n\n58\nLaboratory Manual"
    ],
    "applications": [
      "This result helps in solving various\ngeometrical problems. It also helps in\nderiving the formula for the area of a\nparalleogram."
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 19"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 19?",
          "a": "Maths Activity 19"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 19.",
        "a": "Maths Activity 19"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 19'.",
        "a": "This result helps in solving various\ngeometrical problems. It also helps in\nderiving the formula for the area of a\nparalleogram."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 19?",
        "a": "Maths Activity 19"
      }
    ]
  },
  {
    "id": 20,
    "unit": 2,
    "unitName": "Coordinate & Geometry",
    "subject": "Geometry",
    "book": "9m2",
    "shortTitle": "Triangles on Same Base & Parallels",
    "title": "Triangles on Same Base & Parallels",
    "aim": "Maths Activity 20",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 20,
      "title": "Maths Activity 20",
      "unit": 2
    },
    "theory": [
      "Count the number of squares contained in each of the above triangles, taking half square as 1 2 and more than half as 1 square, leaving those squares which contain less than 1 2 squares.",
      "See that the area of all these triangles is the same. This shows that triangles on the same base and between the same parallels are equal in area."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 20"
      }
    ],
    "materials": [
      {
        "id": "mm9_20_0",
        "label": "graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_1",
        "label": "pair of wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_2",
        "label": "colour box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_4",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_5",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_6",
        "label": "geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_20_0",
        "text": "Prepare graph paper",
        "requires": "mm9_20_0"
      },
      {
        "id": "mc9_20_1",
        "text": "Prepare pair of wooden strips",
        "requires": "mm9_20_1"
      },
      {
        "id": "mc9_20_2",
        "text": "Prepare colour box",
        "requires": "mm9_20_2"
      },
      {
        "id": "mc9_20_3",
        "text": "Prepare scissors",
        "requires": "mm9_20_3"
      },
      {
        "id": "mc9_20_4",
        "text": "Prepare cutter",
        "requires": "mm9_20_4"
      },
      {
        "id": "mc9_20_5",
        "text": "Prepare adhesive",
        "requires": "mm9_20_5"
      }
    ],
    "procedure": [
      "Maths Activity 20"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 20",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result helps in solving various geometric problems. It also helps in finding\nthe formula for area of a triangle."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result helps in solving various geometric problems. It also helps in finding\nthe formula for area of a triangle."
    ],
    "examGuide": {
      "topics": [
        "Coordinate & Geometry",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 20"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 20?",
          "a": "Maths Activity 20"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 20.",
        "a": "Maths Activity 20"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 20'.",
        "a": "This result helps in solving various geometric problems. It also helps in finding\nthe formula for area of a triangle."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 20?",
        "a": "Maths Activity 20"
      }
    ]
  },
  {
    "id": 21,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Ratio of Areas: Triangle & Parallelogram",
    "title": "Ratio of Areas: Triangle & Parallelogram",
    "aim": "Maths Activity 21",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 21,
      "title": "Maths Activity 21",
      "unit": 3
    },
    "theory": [
      "AB is parallel to CD and P is any point on CD.",
      "Triangle PAB and parallelogram ABCD are on the same base AB and between the same parallels.",
      "Count the number of squares contained in each of the above triangle and parallelograms, keeping half square as 1 2 and more than half as 1 square, leaving those squares which contain less than half square.",
      "See that area of the triangle PAB is half of the area of parallelograms ABCD."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 21"
      }
    ],
    "materials": [
      {
        "id": "mm9_21_0",
        "label": "graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_1",
        "label": "colour box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_2",
        "label": "a pair of wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_4",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_5",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_6",
        "label": "geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_21_0",
        "text": "Prepare graph paper",
        "requires": "mm9_21_0"
      },
      {
        "id": "mc9_21_1",
        "text": "Prepare colour box",
        "requires": "mm9_21_1"
      },
      {
        "id": "mc9_21_2",
        "text": "Prepare a pair of wooden strips",
        "requires": "mm9_21_2"
      },
      {
        "id": "mc9_21_3",
        "text": "Prepare scissors",
        "requires": "mm9_21_3"
      },
      {
        "id": "mc9_21_4",
        "text": "Prepare cutter",
        "requires": "mm9_21_4"
      },
      {
        "id": "mc9_21_5",
        "text": "Prepare adhesive",
        "requires": "mm9_21_5"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard of a convenient size and paste a white paper on it.",
      "Cut out a circle of suitable radius on a coloured drawing sheet and paste on the cardboard.",
      "Take two points B and C on the circle to obtain the arc BC .",
      "Join the points B and C to the centre O to obtain an angle subtended by the arc BC at the centre O.",
      "Take any point A on the remaining part of the circle. Join it to B and C to get ∠BAC subtended by the arc BC on any point A on the remaining part of the circle .",
      "Make a cut-out of ∠BOC and two cut- outs of angle BAC, using transparent sheet ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 21",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity is useful in deriving formula\nfor the area of a triangle and also in solving\nproblems on mensuration.\nOne should study Mathematics because it is only through\nMathematics that nature can be conceived in hormonious\nform.\n– Birkhoff"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "You may take different triangles\nPAB by taking different positions\nof point P and the two parallel\nstrips"
    ],
    "applications": [
      "This activity is useful in deriving formula\nfor the area of a triangle and also in solving\nproblems on mensuration.\nOne should study Mathematics because it is only through\nMathematics that nature can be conceived in hormonious\nform.\n– Birkhoff"
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 21"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 21?",
          "a": "Maths Activity 21"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 21.",
        "a": "Maths Activity 21"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 21'.",
        "a": "This activity is useful in deriving formula\nfor the area of a triangle and also in solving\nproblems on mensuration.\nOne should study Mathematics because it is only through\nMathematics that nature can be conceived in hormonious\nform.\n– Birkhoff"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 21?",
        "a": "Maths Activity 21"
      }
    ]
  },
  {
    "id": 22,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Angle at Centre = 2 × Angle at Circle",
    "title": "Angle at Centre = 2 × Angle at Circle",
    "aim": "Angle at Centre = 2 × Angle at Circle",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 22,
      "title": "Angle at Centre = 2 × Angle at Circle",
      "unit": 3
    },
    "theory": [
      "Place the two cut-outs of ∠BAC on the cut-out of angle BOC, adjacent to each as shown in the . Clearly, 2 ∠BAC = ∠BOC, i.e., the angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle."
    ],
    "formulas": [
      {
        "label": "Circle Theorems",
        "expr": "∠AOB(centre) = 2 × ∠ACB(circle)  |  Semicircle angle = 90°"
      }
    ],
    "materials": [
      {
        "id": "mm9_22_0",
        "label": "coloured drawing sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_1",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_2",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_3",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_4",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_5",
        "label": "transparent sheet",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_22_0",
        "text": "Prepare coloured drawing sheets",
        "requires": "mm9_22_0"
      },
      {
        "id": "mc9_22_1",
        "text": "Prepare scissors",
        "requires": "mm9_22_1"
      },
      {
        "id": "mc9_22_2",
        "text": "Prepare sketch pens",
        "requires": "mm9_22_2"
      },
      {
        "id": "mc9_22_3",
        "text": "Prepare adhesive",
        "requires": "mm9_22_3"
      },
      {
        "id": "mc9_22_4",
        "text": "Prepare geometry box",
        "requires": "mm9_22_4"
      },
      {
        "id": "mc9_22_5",
        "text": "Prepare transparent sheet",
        "requires": "mm9_22_5"
      }
    ],
    "procedure": [
      "Angle at Centre = 2 × Angle at Circle"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 22",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This property is used in proving many other important results such as angles in\nthe same segment of a circle are equal, opposite angles of a cyclic quadrilateral\nare supplementary, etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This property is used in proving many other important results such as angles in\nthe same segment of a circle are equal, opposite angles of a cyclic quadrilateral\nare supplementary, etc."
    ],
    "examGuide": {
      "topics": [
        "Inscribed angle theorem",
        "Angle in semicircle = 90°"
      ],
      "extraFormulas": [
        {
          "label": "Circle Theorems",
          "expr": "∠AOB(centre) = 2 × ∠ACB(circle)  |  Semicircle angle = 90°"
        }
      ],
      "deepNotes": [
        "Both theorems are immediate corollaries! When arc AB becomes a semicircle, central angle = 180°, so angle at the circumference is ALWAYS 180°/2 = 90°!"
      ],
      "traps": [
        "The reflex central angle corresponds to the angle on the MINOR arc — watch out for obtuse vs acute cases!"
      ],
      "viva": [
        {
          "q": "If angle at the centre subtended by a chord is 130°, what is the angle subtended on the major arc?",
          "a": "130° / 2 = 65°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 22.",
        "a": "Angle at Centre = 2 × Angle at Circle"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Angle at Centre = 2 × Angle at Circle'.",
        "a": "This property is used in proving many other important results such as angles in\nthe same segment of a circle are equal, opposite angles of a cyclic quadrilateral\nare supplementary, etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If angle at the centre subtended by a chord is 130°, what is the angle subtended on the major arc?",
        "a": "130° / 2 = 65°."
      }
    ]
  },
  {
    "id": 23,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Angles in Same Segment of Circle",
    "title": "Angles in Same Segment of Circle",
    "aim": "Maths Activity 23",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 23,
      "title": "Maths Activity 23",
      "unit": 3
    },
    "theory": [
      "Put the cut-outs of ∠ACB and ∠ADB on each other such that vertex C falls on vertex D . In , ∠ACB covers ∠ADB completely. So, ∠ACB = ∠ADB."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 23"
      }
    ],
    "materials": [
      {
        "id": "mm9_23_0",
        "label": "To verify that the angles in the same segment of a circle are equal. Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_1",
        "label": "coloured glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_2",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_3",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_4",
        "label": "white paper and adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_23_0",
        "text": "Prepare To verify that the angles in the same segment of a circle are equal. Geometry box",
        "requires": "mm9_23_0"
      },
      {
        "id": "mc9_23_1",
        "text": "Prepare coloured glazed papers",
        "requires": "mm9_23_1"
      },
      {
        "id": "mc9_23_2",
        "text": "Prepare scissors",
        "requires": "mm9_23_2"
      },
      {
        "id": "mc9_23_3",
        "text": "Prepare cardboard",
        "requires": "mm9_23_3"
      },
      {
        "id": "mc9_23_4",
        "text": "Prepare white paper and adhesive",
        "requires": "mm9_23_4"
      }
    ],
    "procedure": [
      "Take a cardboard of suitable size and paste a white paper on it.",
      "Take a sheet of glazed paper and draw a circle of radius a units on it .",
      "Make a cut-out of the circle and paste it on the cardboard.",
      "Take two points A and B on the circle and join them to form chord AB .",
      "Now take two points C and D on the circle in the same segment and join AC, BC, AD and BD .",
      "Take replicas of the angles ∠ACB and ∠ADB. 66 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 23",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result may be used in proving other theorems/riders of geometry related to\ncircles."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result may be used in proving other theorems/riders of geometry related to\ncircles."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 23"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 23?",
          "a": "Maths Activity 23"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 23.",
        "a": "Maths Activity 23"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 23'.",
        "a": "This result may be used in proving other theorems/riders of geometry related to\ncircles."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 23?",
        "a": "Maths Activity 23"
      }
    ]
  },
  {
    "id": 24,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Cyclic Quadrilateral Opposite Angles",
    "title": "Cyclic Quadrilateral Opposite Angles",
    "aim": "Cyclic Quadrilateral Opposite Angles",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 24,
      "title": "Cyclic Quadrilateral Opposite Angles",
      "unit": 3
    },
    "theory": [
      "Paste cut-outs of the opposite angles ∠1 and ∠3, ∠2 and ∠4 to make straight angles Thus ∠1 + ∠3 = 180° and ∠2 + ∠4 = 180°."
    ],
    "formulas": [
      {
        "label": "Cyclic Rule",
        "expr": "∠A + ∠C = 180°  and  ∠B + ∠D = 180°"
      }
    ],
    "materials": [
      {
        "id": "mm9_24_0",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_1",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_2",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_3",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_4",
        "label": "transparent sheet",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_24_0",
        "text": "Prepare geometry box",
        "requires": "mm9_24_0"
      },
      {
        "id": "mc9_24_1",
        "text": "Prepare scissors",
        "requires": "mm9_24_1"
      },
      {
        "id": "mc9_24_2",
        "text": "Prepare sketch pens",
        "requires": "mm9_24_2"
      },
      {
        "id": "mc9_24_3",
        "text": "Prepare adhesive",
        "requires": "mm9_24_3"
      },
      {
        "id": "mc9_24_4",
        "text": "Prepare transparent sheet",
        "requires": "mm9_24_4"
      }
    ],
    "procedure": [
      "Take a chart paper and draw a circle of radius on it.",
      "In the circle, draw a quadrilateral so that all the four vertices of the quadrilateral lie on the circle. Name the angles and colour them",
      "Make the cut-outs of the angles 68 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 24",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The concept may be used in solving various problems in geometry."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The concept may be used in solving various problems in geometry."
    ],
    "examGuide": {
      "topics": [
        "Supplementary opposite angles",
        "Exterior angle = interior opposite"
      ],
      "extraFormulas": [
        {
          "label": "Cyclic Rule",
          "expr": "∠A + ∠C = 180°  and  ∠B + ∠D = 180°"
        }
      ],
      "deepNotes": [
        "A quadrilateral is cyclic if and only if its opposite angles sum to 180° (all 4 vertices lie on one circle). Every rectangle, square, and isosceles trapezium is cyclic!"
      ],
      "traps": [
        "A general parallelogram or rhombus is NOT cyclic unless all angles are 90° (a rectangle/square)."
      ],
      "viva": [
        {
          "q": "In a cyclic quadrilateral ABCD, ∠A = 78°. Find ∠C.",
          "a": "∠C = 180° − 78° = 102°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 24.",
        "a": "Cyclic Quadrilateral Opposite Angles"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Cyclic Quadrilateral Opposite Angles'.",
        "a": "The concept may be used in solving various problems in geometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In a cyclic quadrilateral ABCD, ∠A = 78°. Find ∠C.",
        "a": "∠C = 180° − 78° = 102°."
      }
    ]
  },
  {
    "id": 25,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Area of Circle (πr²)",
    "title": "Area of Circle (πr²)",
    "aim": "Maths Activity 25",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 25,
      "title": "Maths Activity 25",
      "unit": 3
    },
    "theory": [
      "Figure formed by the two trapeziums is a parallelogram ABCD.",
      "Side AB of the parallelogram = (a + b) units and its corresponding altitude = h units.",
      "Area of each trapezium 1 2 = (area of parallelogram) ( ) 1 2 a b h = + × Therefore, area of trapezium ( ) 1 2 a b h = + × 1 2 = (sum of parallel sides) × perpendicular distance. Here, area is in square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 25"
      }
    ],
    "materials": [
      {
        "id": "mm9_25_0",
        "label": "To find the formula for the area of a trapezium experimentally. Hardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_1",
        "label": "thermocol",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_2",
        "label": "coloured glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_3",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_4",
        "label": "scissors",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_25_0",
        "text": "Prepare To find the formula for the area of a trapezium experimentally. Hardboard",
        "requires": "mm9_25_0"
      },
      {
        "id": "mc9_25_1",
        "text": "Prepare thermocol",
        "requires": "mm9_25_1"
      },
      {
        "id": "mc9_25_2",
        "text": "Prepare coloured glazed papers",
        "requires": "mm9_25_2"
      },
      {
        "id": "mc9_25_3",
        "text": "Prepare adhesive",
        "requires": "mm9_25_3"
      },
      {
        "id": "mc9_25_4",
        "text": "Prepare scissors",
        "requires": "mm9_25_4"
      }
    ],
    "procedure": [
      "Take a piece of hardboard for the base of the model.",
      "Cut two congruent trapeziums of parallel sides a and b units .",
      "Place them on the hardboard 70 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 25",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This concept is used for finding the formula for area of a triangle in coordinate\ngeometry. This may also be used in finding the area of a field which can be split\ninto different trapeziums and right triangles."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This concept is used for finding the formula for area of a triangle in coordinate\ngeometry. This may also be used in finding the area of a field which can be split\ninto different trapeziums and right triangles."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 25"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 25?",
          "a": "Maths Activity 25"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 25.",
        "a": "Maths Activity 25"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 25'.",
        "a": "This concept is used for finding the formula for area of a triangle in coordinate\ngeometry. This may also be used in finding the area of a field which can be split\ninto different trapeziums and right triangles."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 25?",
        "a": "Maths Activity 25"
      }
    ]
  },
  {
    "id": 26,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Surface Area of a Cube (6a²)",
    "title": "Surface Area of a Cube (6a²)",
    "aim": "Maths Activity 26",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 26,
      "title": "Maths Activity 26",
      "unit": 3
    },
    "theory": [
      "Each face of the cube so obtained is a square of side a units. Therefore, area of one face of the cube is a² square units.",
      "Thus, the surface area of the cube with side a units = 6a2 square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 26"
      }
    ],
    "materials": [
      {
        "id": "mm9_26_0",
        "label": "To form a cube and find the formula for its surface area experimentally. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_1",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_2",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_3",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_4",
        "label": "sketch pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_26_0",
        "text": "Prepare To form a cube and find the formula for its surface area experimentally. Cardboard",
        "requires": "mm9_26_0"
      },
      {
        "id": "mc9_26_1",
        "text": "Prepare ruler",
        "requires": "mm9_26_1"
      },
      {
        "id": "mc9_26_2",
        "text": "Prepare cutter",
        "requires": "mm9_26_2"
      },
      {
        "id": "mc9_26_3",
        "text": "Prepare cellotape",
        "requires": "mm9_26_3"
      },
      {
        "id": "mc9_26_4",
        "text": "Prepare sketch pen/pencil",
        "requires": "mm9_26_4"
      }
    ],
    "procedure": [
      "Make six identical squares each of side a units, using cardboard and join them as shown in using a cellotape.",
      "Fold the squares along the dotted markings to form a cube . 72 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 26",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result is useful in estimating\nmaterials required for making cubical\nboxes needed for packing."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Instead of making six squares\nseparately as done in the activity,\na net of a cube be directly\nprepared on the cardboard itself."
    ],
    "applications": [
      "This result is useful in estimating\nmaterials required for making cubical\nboxes needed for packing."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 26"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 26?",
          "a": "Maths Activity 26"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 26.",
        "a": "Maths Activity 26"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 26'.",
        "a": "This result is useful in estimating\nmaterials required for making cubical\nboxes needed for packing."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 26?",
        "a": "Maths Activity 26"
      }
    ]
  },
  {
    "id": 27,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Surface Area of a Cuboid",
    "title": "Surface Area of a Cuboid",
    "aim": "Maths Activity 27",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 27,
      "title": "Maths Activity 27",
      "unit": 3
    },
    "theory": [
      "Area of a rectangle of dimensions ( a units × b units) = ab square units. Area of a rectangle of dimensions ( b units × c units) = bc square units. Area of a rectangle of dimensions ( c units × a units) = ca square units. Surface area of the cuboid so formed = (2 × ab + 2 × bc + 2 × ca) square units = 2 (ab + bc + ca) square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 27"
      }
    ],
    "materials": [
      {
        "id": "mm9_27_0",
        "label": "To form a cuboid and find the formula for its surface area experimentally. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_1",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_2",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_3",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_4",
        "label": "sketch pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_27_0",
        "text": "Prepare To form a cuboid and find the formula for its surface area experimentally. Cardboard",
        "requires": "mm9_27_0"
      },
      {
        "id": "mc9_27_1",
        "text": "Prepare cellotape",
        "requires": "mm9_27_1"
      },
      {
        "id": "mc9_27_2",
        "text": "Prepare cutter",
        "requires": "mm9_27_2"
      },
      {
        "id": "mc9_27_3",
        "text": "Prepare ruler",
        "requires": "mm9_27_3"
      },
      {
        "id": "mc9_27_4",
        "text": "Prepare sketch pen/pencil",
        "requires": "mm9_27_4"
      }
    ],
    "procedure": [
      "Make two identical rectangles of dimensions a units × b units, two identical rectangles of dimensions b units × c units and two identical rectangles of dimensions c units × a units, using a cardboard and cut them out.",
      "Arrange these six rectangles as shown in to obtain a net for the cuboid to be made.",
      "Fold the rectangles along the dotted markings using cello-tape to form a cuboid . 74 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 27",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result is useful in estimating\nmaterials required for making cuboidal\nboxes/almirahs, etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Instead of making six rectangles\nseparately, as done in the activity,\na net of a cuboid be directly\nprepared on the cardboard itself."
    ],
    "applications": [
      "This result is useful in estimating\nmaterials required for making cuboidal\nboxes/almirahs, etc."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 27"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 27?",
          "a": "Maths Activity 27"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 27.",
        "a": "Maths Activity 27"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 27'.",
        "a": "This result is useful in estimating\nmaterials required for making cuboidal\nboxes/almirahs, etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 27?",
        "a": "Maths Activity 27"
      }
    ]
  },
  {
    "id": 28,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Cone from a Circular Sector",
    "title": "Cone from a Circular Sector",
    "aim": "Cone from Sector of a Circle",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 28,
      "title": "Cone from Sector of a Circle",
      "unit": 3
    },
    "theory": [
      "Slant height of the cone = radius of the circle = l.",
      "Radius of the base of the cone = r.",
      "Circumference of the base of the cone = Arc length of the sector = 2πr.",
      "Curved surface area of the cone = Area of the sector Arc length = Area of the circle Circumference of the circle × 2 2π π π . 2π = × = r l rl l"
    ],
    "formulas": [
      {
        "label": "Sector → Cone",
        "expr": "l = R  |  2πr = (θ/360°)×2πR  ⇒  r = R·θ/360°  |  CSA = πrl"
      }
    ],
    "materials": [
      {
        "id": "mm9_28_0",
        "label": "acrylic sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_1",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_2",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_3",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_4",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_5",
        "label": "nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_6",
        "label": "marker",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_28_0",
        "text": "Prepare acrylic sheets",
        "requires": "mm9_28_0"
      },
      {
        "id": "mc9_28_1",
        "text": "Prepare cellotape",
        "requires": "mm9_28_1"
      },
      {
        "id": "mc9_28_2",
        "text": "Prepare glazed papers",
        "requires": "mm9_28_2"
      },
      {
        "id": "mc9_28_3",
        "text": "Prepare sketch pens",
        "requires": "mm9_28_3"
      },
      {
        "id": "mc9_28_4",
        "text": "Prepare white paper",
        "requires": "mm9_28_4"
      },
      {
        "id": "mc9_28_5",
        "text": "Prepare nails",
        "requires": "mm9_28_5"
      }
    ],
    "procedure": [
      "Take a wooden hardboard of a convenient size and paste a white paper on it.",
      "Cut out a circle of radius l from a acrylic sheet .",
      "Cut out a sector of angle q degrees from the circle .",
      "Bring together both the radii of the sector to form a cone and paste the ends using a cellotape and fix it on the hardboard . 76 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 28",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The result is useful in\n1. estimating canvas required to make a conical tent\n2. estimating material required to make Joker’s cap, ice cream cone, etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The result is useful in\n1. estimating canvas required to make a conical tent\n2. estimating material required to make Joker’s cap, ice cream cone, etc."
    ],
    "examGuide": {
      "topics": [
        "Sector arc = base circumference",
        "Slant height l = sector radius R"
      ],
      "extraFormulas": [
        {
          "label": "Sector → Cone",
          "expr": "l = R  |  2πr = (θ/360°)×2πR  ⇒  r = R·θ/360°  |  CSA = πrl"
        }
      ],
      "deepNotes": [
        "When you roll a circular sector of radius R and central angle θ into a cone: sector radius R becomes SLANT HEIGHT l (NOT height h!), and sector arc length becomes base circumference 2πr!"
      ],
      "traps": [
        "Never confuse vertical height h with slant height l — remember l² = r² + h²."
      ],
      "viva": [
        {
          "q": "A semicircular sheet (θ=180°) of radius 14 cm is rolled into a cone. Find base radius r.",
          "a": "r = 14 × (180/360) = 7 cm!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 28.",
        "a": "Cone from Sector of a Circle"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Cone from Sector of a Circle'.",
        "a": "The result is useful in\n1. estimating canvas required to make a conical tent\n2. estimating material required to make Joker’s cap, ice cream cone, etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A semicircular sheet (θ=180°) of radius 14 cm is rolled into a cone. Find base radius r.",
        "a": "r = 14 × (180/360) = 7 cm!"
      }
    ]
  },
  {
    "id": 29,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Volume of Cylinder vs Cone & Sphere",
    "title": "Volume of Cylinder vs Cone & Sphere",
    "aim": "Maths Activity 29",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 29,
      "title": "Maths Activity 29",
      "unit": 3
    },
    "theory": [
      "Fill the cone with sand (or salt) and pour it twice into the hemisphere. The hemisphere is completely filled with sand. Therefore, volume of cone 1 2 = volume of hemisphere.",
      "Fill the cone with sand (or salt ) and pour it thrice into the cylinder. The cylinder is completely filled with sand. Therefore, volume of cone 1 3 = volume of cylinder.",
      "Volume of cone : Volume of hemisphere : Volume of cylinder = 1:2:3"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 29"
      }
    ],
    "materials": [
      {
        "id": "mm9_29_0",
        "label": "To find the relationship among the volumes of a right circular cone",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_1",
        "label": "a hemisphere and a right circular cylinder of equal radii and equal heights. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_2",
        "label": "acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_3",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_4",
        "label": "a hollow ball",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_5",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_6",
        "label": "marker",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_7",
        "label": "sand or salt",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_29_0",
        "text": "Prepare To find the relationship among the volumes of a right circular cone",
        "requires": "mm9_29_0"
      },
      {
        "id": "mc9_29_1",
        "text": "Prepare a hemisphere and a right circular cylinder of equal radii and equal heights. Cardboard",
        "requires": "mm9_29_1"
      },
      {
        "id": "mc9_29_2",
        "text": "Prepare acrylic sheet",
        "requires": "mm9_29_2"
      },
      {
        "id": "mc9_29_3",
        "text": "Prepare cutter",
        "requires": "mm9_29_3"
      },
      {
        "id": "mc9_29_4",
        "text": "Prepare a hollow ball",
        "requires": "mm9_29_4"
      },
      {
        "id": "mc9_29_5",
        "text": "Prepare adhesive",
        "requires": "mm9_29_5"
      }
    ],
    "procedure": [
      "Take a hollow ball of radius, say, a units and cut this ball into two halves .",
      "Make a cone of radius a and height a by cutting a sector of a circle of suitable radius using acrylic sheet and place it on the cardboard .",
      "Make a cylinder of radius a and height a, by cutting a rectangular sheet of a suitable size. Stick it on the cardboard . 78 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 29",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "1. This relationship is useful in obtaining the formula for the volume of a cone\nand that of a hemisphere/sphere from the formula of volume of a cylinder.\n2. This relationship among the volumes can be used in making packages of the\nsame material in containers of different shapes such as cone, hemisphere,\ncylinder."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "1. This relationship is useful in obtaining the formula for the volume of a cone\nand that of a hemisphere/sphere from the formula of volume of a cylinder.\n2. This relationship among the volumes can be used in making packages of the\nsame material in containers of different shapes such as cone, hemisphere,\ncylinder."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 29"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 29?",
          "a": "Maths Activity 29"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 29.",
        "a": "Maths Activity 29"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 29'.",
        "a": "1. This relationship is useful in obtaining the formula for the volume of a cone\nand that of a hemisphere/sphere from the formula of volume of a cylinder.\n2. This relationship among the volumes can be used in making packages of the\nsame material in containers of different shapes such as cone, hemisp"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 29?",
        "a": "Maths Activity 29"
      }
    ]
  },
  {
    "id": 30,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "CSA of Right Circular Cylinder (2πrh)",
    "title": "CSA of Right Circular Cylinder (2πrh)",
    "aim": "Maths Activity 30",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 30,
      "title": "Maths Activity 30",
      "unit": 3
    },
    "theory": [
      "Length of the rectangular paper = l = circumference of the base of the cylinder = 2πr, where r is the radius of the cylinder.",
      "Breadth of the rectangular paper = b = height (h) of the cylinder.",
      "The curved surface area of the cylinder is equal to the area of the rectangle = l × b = 2πr × h = 2πrh square units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 30"
      }
    ],
    "materials": [
      {
        "id": "mm9_30_0",
        "label": "To find a formula for the curved surface area of a right circular cylinder",
        "kind": "apparatus"
      },
      {
        "id": "mm9_30_1",
        "label": "experimentally. Coloured chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_30_2",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_30_3",
        "label": "ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_30_0",
        "text": "Prepare To find a formula for the curved surface area of a right circular cylinder",
        "requires": "mm9_30_0"
      },
      {
        "id": "mc9_30_1",
        "text": "Prepare experimentally. Coloured chart paper",
        "requires": "mm9_30_1"
      },
      {
        "id": "mc9_30_2",
        "text": "Prepare cellotape",
        "requires": "mm9_30_2"
      },
      {
        "id": "mc9_30_3",
        "text": "Prepare ruler",
        "requires": "mm9_30_3"
      }
    ],
    "procedure": [
      "Take a rectangular chart paper of length l units and breadth b units .",
      "Fold this paper along its breadth and join the two ends by using cellotape and obtain a cylinder 80 Laboratory Manual"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 30",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result can be used in finding the material used in making cylindrical\ncontainers, i.e., powder tins, drums, oil tanks used in industrial units, overhead\nwater tanks, etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result can be used in finding the material used in making cylindrical\ncontainers, i.e., powder tins, drums, oil tanks used in industrial units, overhead\nwater tanks, etc."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 30"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 30?",
          "a": "Maths Activity 30"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 30.",
        "a": "Maths Activity 30"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 30'.",
        "a": "This result can be used in finding the material used in making cylindrical\ncontainers, i.e., powder tins, drums, oil tanks used in industrial units, overhead\nwater tanks, etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 30?",
        "a": "Maths Activity 30"
      }
    ]
  },
  {
    "id": 31,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Surface Area of a Sphere (4πr²)",
    "title": "Surface Area of a Sphere (4πr²)",
    "aim": "Surface Area of Sphere = 4πr²",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 31,
      "title": "Surface Area of Sphere = 4πr²",
      "unit": 3
    },
    "theory": [
      "Let the length of string which covers a circle (radius r) be denoted by a. The string which had completely covered the surface area of ball has been used completely to fill the region of four circles (all of the same radius as of ball or sphere). This suggests: Length of string needed to cover sphere of radius r = 4 × length of string needed to cover one circle i.e., l = 4a or, surface area of sphere = 4 × area of a circle of radius r So, surface area of a sphere = 4πr2"
    ],
    "formulas": [
      {
        "label": "Sphere & Hemisphere",
        "expr": "Sphere SA = 4πr²  |  Hemisphere CSA = 2πr²  |  TSA = 3πr²"
      }
    ],
    "materials": [
      {
        "id": "mm9_31_0",
        "label": "To obtain the formula for the surface area of a sphere. A ball",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_1",
        "label": "cardboard/wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_2",
        "label": "thick sheet of paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_3",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_4",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_5",
        "label": "string",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_6",
        "label": "measuring tape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_7",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_31_0",
        "text": "Prepare To obtain the formula for the surface area of a sphere. A ball",
        "requires": "mm9_31_0"
      },
      {
        "id": "mc9_31_1",
        "text": "Prepare cardboard/wooden strips",
        "requires": "mm9_31_1"
      },
      {
        "id": "mc9_31_2",
        "text": "Prepare thick sheet of paper",
        "requires": "mm9_31_2"
      },
      {
        "id": "mc9_31_3",
        "text": "Prepare ruler",
        "requires": "mm9_31_3"
      },
      {
        "id": "mc9_31_4",
        "text": "Prepare cutter",
        "requires": "mm9_31_4"
      },
      {
        "id": "mc9_31_5",
        "text": "Prepare string",
        "requires": "mm9_31_5"
      }
    ],
    "procedure": [
      "Take a spherical ball and find its diameter by placing it between two vertical boards (or wooden strips) . Denote the diameter as d.",
      "Mark the topmost part of ball and fix a pin .",
      "Taking support of pin, wrap the ball (spirally) with string completely, so that on the ball no space is left uncovered .",
      "Mark the starting and finishing points on the string, measure the length between these two marks and denote it by l. Slowly, unwind the string from the surface of ball.",
      "On the thick sheet of paper, draw 4 circles of radius ‘r’ (radius equal to the radius of ball). 82 Laboratory Manual",
      "Start filling the circles one by one with string that you have wound around the ball.",
      "Collect data from day to day life such as weights of students in a class and make a frequency distribution table. Case I : For classes of equal widths"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 31",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result is useful in finding the cost\nof painting, repairing, constructing\nspherical and hemispherical objects.\nPRECAUTIONS\n• Measure diameter of ball\ncarefully.\n• Wrap the ball completely so\nthat no space is left uncovered.\n• Thinner the string more is the\naccuracy.\n\n84\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result is useful in finding the cost\nof painting, repairing, constructing\nspherical and hemispherical objects.\nPRECAUTIONS\n• Measure diameter of ball\ncarefully.\n• Wrap the ball completely so\nthat no space is left uncovered.\n• Thinner the string more is the\naccuracy.\n\n84\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Archimedes' hat-box theorem",
        "Hemisphere CSA vs TSA"
      ],
      "extraFormulas": [
        {
          "label": "Sphere & Hemisphere",
          "expr": "Sphere SA = 4πr²  |  Hemisphere CSA = 2πr²  |  TSA = 3πr²"
        }
      ],
      "deepNotes": [
        "The string covering a sphere of radius r completely fills FOUR identical flat circles of radius r! And its volume (4/3)πr³ equals 2/3 of the circumscribing cylinder."
      ],
      "traps": [
        "Solid hemisphere TSA is 3πr² (curved 2πr² + flat circular base πr²), NOT 2πr²!"
      ],
      "viva": [
        {
          "q": "If a sphere's radius doubles, by what factor do its surface area and volume grow?",
          "a": "Surface area × 4 (r²); Volume × 8 (r³)!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 31.",
        "a": "Surface Area of Sphere = 4πr²"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Surface Area of Sphere = 4πr²'.",
        "a": "This result is useful in finding the cost\nof painting, repairing, constructing\nspherical and hemispherical objects.\nPRECAUTIONS\n• Measure diameter of ball\ncarefully.\n• Wrap the ball completely so\nthat no space is left uncovered.\n• Thinner the string more is the\naccuracy.\n\n84\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a sphere's radius doubles, by what factor do its surface area and volume grow?",
        "a": "Surface area × 4 (r²); Volume × 8 (r³)!"
      }
    ]
  },
  {
    "id": 32,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Histograms (Equal & Varying Widths)",
    "title": "Histograms (Equal & Varying Widths)",
    "aim": "Histogram (Equal & Varying Widths)",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 32,
      "title": "Histogram (Equal & Varying Widths)",
      "unit": 3
    },
    "theory": [
      "Different numerical values can be taken for a, b, c, d, e and f.",
      "With these numerical values, histograms of equal widths and varying widths can be drawn.",
      "Prepare a frequency distribution table (using tally marks) for digits 0, 1, ..., 8, 9 as shown below:"
    ],
    "formulas": [
      {
        "label": "Adjusted Height",
        "expr": "Adjusted Height = (Frequency / Class Width) × Minimum Width"
      }
    ],
    "materials": [
      {
        "id": "mm9_32_0",
        "label": "To draw histograms for classes of equal widths and varying widths. Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_1",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_2",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_4",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_5",
        "label": "cardboard",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_32_0",
        "text": "Prepare To draw histograms for classes of equal widths and varying widths. Graph paper",
        "requires": "mm9_32_0"
      },
      {
        "id": "mc9_32_1",
        "text": "Prepare geometry box",
        "requires": "mm9_32_1"
      },
      {
        "id": "mc9_32_2",
        "text": "Prepare sketch pens",
        "requires": "mm9_32_2"
      },
      {
        "id": "mc9_32_3",
        "text": "Prepare scissors",
        "requires": "mm9_32_3"
      },
      {
        "id": "mc9_32_4",
        "text": "Prepare adhesive",
        "requires": "mm9_32_4"
      },
      {
        "id": "mc9_32_5",
        "text": "Prepare cardboard",
        "requires": "mm9_32_5"
      }
    ],
    "procedure": [
      "Take a telephone directory and select a page at random.",
      "Count the number of telephone numbers on the selected page. Let it be ‘N’.",
      "Unit place of a telephone number can be occupied by any one of the digits 0, 1, ..., 9.",
      "Prepare a frequency distribution table for the digits, at unit’s place using tally marks.",
      "Write the frequency of each of the digits 0, 1, 2, ...8, 9 from the table.",
      "Find the probability of each digit using the formula for experimental probability."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 32",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Histograms are used in presenting large data in a concise form pictorially.\n\n88\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Histograms are used in presenting large data in a concise form pictorially.\n\n88\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Frequency density = Frequency / Class Width",
        "Bar area ∝ frequency"
      ],
      "extraFormulas": [
        {
          "label": "Adjusted Height",
          "expr": "Adjusted Height = (Frequency / Class Width) × Minimum Width"
        }
      ],
      "deepNotes": [
        "HUGE EXAM TRAP: When class widths are UNEQUAL, bar HEIGHT is NOT frequency — bar AREA must be proportional to frequency! Always scale heights using the adjusted-frequency formula."
      ],
      "traps": [
        "No gaps between histogram bars (continuous data), unlike bar graphs (categorical data)."
      ],
      "viva": [
        {
          "q": "A class 30–50 (width 20) has frequency 16, min class width is 10. Find adjusted bar height.",
          "a": "(16 / 20) × 10 = 8."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 32.",
        "a": "Histogram (Equal & Varying Widths)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Histogram (Equal & Varying Widths)'.",
        "a": "Histograms are used in presenting large data in a concise form pictorially.\n\n88\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "A class 30–50 (width 20) has frequency 16, min class width is 10. Find adjusted bar height.",
        "a": "(16 / 20) × 10 = 8."
      }
    ]
  },
  {
    "id": 33,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Experimental Probability (Spinner/Digits)",
    "title": "Experimental Probability (Spinner/Digits)",
    "aim": "Experimental vs Theoretical Probability",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 33,
      "title": "Experimental vs Theoretical Probability",
      "unit": 3
    },
    "theory": [
      "Experimental vs Theoretical Probability"
    ],
    "formulas": [
      {
        "label": "Probability",
        "expr": "P(E) = Favourable outcomes / Total trials   |   P(E) + P(not E) = 1"
      }
    ],
    "materials": [
      {
        "id": "mm9_33_0",
        "label": "note book",
        "kind": "apparatus"
      },
      {
        "id": "mm9_33_1",
        "label": "pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_33_2",
        "label": "ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_33_0",
        "text": "Prepare note book",
        "requires": "mm9_33_0"
      },
      {
        "id": "mc9_33_1",
        "text": "Prepare pen",
        "requires": "mm9_33_1"
      },
      {
        "id": "mc9_33_2",
        "text": "Prepare ruler",
        "requires": "mm9_33_2"
      }
    ],
    "procedure": [
      "Experimental vs Theoretical Probability"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 33",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Concept of experimental probability is used for deciding premium tables by\ninsurance companies, by metreological department to forecast weather, for\nforecasting the performance of a company in stock market.\nThe mathematics experience of the students is incomplete\nif he never had the opportunity to solve a problem invented\nby himself.\n– G. Polya"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Concept of experimental probability is used for deciding premium tables by\ninsurance companies, by metreological department to forecast weather, for\nforecasting the performance of a company in stock market.\nThe mathematics experience of the students is incomplete\nif he never had the opportunity to solve a problem inven"
    ],
    "examGuide": {
      "topics": [
        "Law of Large Numbers",
        "Range 0 ≤ P(E) ≤ 1"
      ],
      "extraFormulas": [
        {
          "label": "Probability",
          "expr": "P(E) = Favourable outcomes / Total trials   |   P(E) + P(not E) = 1"
        }
      ],
      "deepNotes": [
        "Experimental (empirical) probability fluctuates when trial count is small, and gradually converges toward theoretical probability as total trials grow very large (Law of Large Numbers)."
      ],
      "traps": [
        "Probability can NEVER be negative or greater than 1!"
      ],
      "viva": [
        {
          "q": "If P(win) = 0.37, what is P(not win)?",
          "a": "1 − 0.37 = 0.63."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 33.",
        "a": "Experimental vs Theoretical Probability"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Experimental vs Theoretical Probability'.",
        "a": "Concept of experimental probability is used for deciding premium tables by\ninsurance companies, by metreological department to forecast weather, for\nforecasting the performance of a company in stock market.\nThe mathematics experience of the students is incomplete\nif he never had the opportunity to s"
      },
      {
        "type": "short",
        "source": "end",
        "q": "If P(win) = 0.37, what is P(not win)?",
        "a": "1 − 0.37 = 0.63."
      }
    ]
  },
  {
    "id": 34,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Mensuration & Prob.",
    "book": "9m3",
    "shortTitle": "Experimental Probability of Coin/Dice",
    "title": "Experimental Probability of Coin/Dice",
    "aim": "Maths Activity 34",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 34,
      "title": "Maths Activity 34",
      "unit": 3
    },
    "theory": [
      "There are 10 groups and each group throws a die 100 times. So, the total number of trials is 1000.",
      "Total number of times 1 has appeared is a Therefore, experimental probability of 1 is P(1)=1000 a Similarly, experimental probability of 2 is P(2)=1000 b , of 3 is P(3)=1000 c , 92 Laboratory Manual of 4 is P(4)=1000 d , of 5 is P(5)=1000 e , of 6 is P(6)=1000 f"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 9 NCERT Activity 34"
      }
    ],
    "materials": [
      {
        "id": "mm9_34_0",
        "label": "note book",
        "kind": "apparatus"
      },
      {
        "id": "mm9_34_1",
        "label": "pen",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_34_0",
        "text": "Prepare note book",
        "requires": "mm9_34_0"
      },
      {
        "id": "mc9_34_1",
        "text": "Prepare pen",
        "requires": "mm9_34_1"
      }
    ],
    "procedure": [
      "Divide the whole class in ten groups say G1, G², G3, ..., G10 of a suitable size.",
      "Allow each group to throw a die 100 times and ask them to note down the observations, i.e., the number of times the outcomes 1, 2, 3, 4, 5 or 6 come up.",
      "Count the number of times 1 has appeared in all the groups. Denote it by a. Similarly, count the number of times each of 2, 3, 4, 5 and 6 has appeared. Denote them by b, c, d, e and f respectively.",
      "Find the probability of each outcome ‘E’ using the formula : Number of times an outcome occured P(E)= Total number of trials"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 34",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Concept of probability is used by several statistical institutions to estimate/\npredict next action based on available data.\nOutcome\\\nGroup\nNumber of times a number comes up on a die\nTotal\n1\n2\n3\n4\n5\n6\nG1\n----\n----\n----\n----\n----\n----\n100\nG2\n----\n----\n----\n----\n----\n----\n100\nG3\n----\n----\n----\n----\n----\n----\n100\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\n.\nG10"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Concept of probability is used by several statistical institutions to estimate/\npredict next action based on available data.\nOutcome\\\nGroup\nNumber of times a number comes up on a die\nTotal\n1\n2\n3\n4\n5\n6\nG1\n----\n----\n----\n----\n----\n----\n100\nG2\n----\n----\n----\n----\n----\n----\n100\nG3\n----\n----\n----\n----\n----\n----\n100\n.\n.\n.\n."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 9 NCERT Activity 34"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 34?",
          "a": "Maths Activity 34"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 34.",
        "a": "Maths Activity 34"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 34'.",
        "a": "Concept of probability is used by several statistical institutions to estimate/\npredict next action based on available data.\nOutcome\\\nGroup\nNumber of times a number comes up on a die\nTotal\n1\n2\n3\n4\n5\n6\nG1\n----\n----\n----\n----\n----\n----\n100\nG2\n----\n----\n----\n----\n----\n----\n100\nG3\n----\n----\n----\n----\n--"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 34?",
        "a": "Maths Activity 34"
      }
    ]
  }
];
window.MATH_10 = [
  {
    "id": 1,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "HCF by Euclid's Division Lemma",
    "title": "HCF by Euclid's Division Lemma",
    "aim": "HCF by Euclid's Division Lemma",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 1,
      "title": "HCF by Euclid's Division Lemma",
      "unit": 1
    },
    "theory": [
      "As per Euclid Division Lemma, depicts a = b × 1 + c (q = 1, r = c) (1) depicts b = c × 2 + d (q = 2, r = d) (2) depicts c = d × 1 + e (q = 1, r = e) (3) and depicts d = e × 2 + 0 (q = 2, r = 0) (4) As per assumptions in Euclid Division Algorithm, HCF of a and b = HCF of b and c = HCF of c and d = HCF of d and e The HCF of d and e is equal to e, from (4) above. So, HCF of a and b = e."
    ],
    "formulas": [
      {
        "label": "Euclid Lemma",
        "expr": "a = bq + r,  0 ≤ r < b  |  HCF(a,b) × LCM(a,b) = a × b"
      }
    ],
    "materials": [
      {
        "id": "mm10_1_0",
        "label": "glazed papers of different colours",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_1",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_2",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_3",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_4",
        "label": "glue etc",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_1_0",
        "text": "Prepare glazed papers of different colours",
        "requires": "mm10_1_0"
      },
      {
        "id": "mc10_1_1",
        "text": "Prepare scissors",
        "requires": "mm10_1_1"
      },
      {
        "id": "mc10_1_2",
        "text": "Prepare ruler",
        "requires": "mm10_1_2"
      },
      {
        "id": "mc10_1_3",
        "text": "Prepare sketch pen",
        "requires": "mm10_1_3"
      },
      {
        "id": "mc10_1_4",
        "text": "Prepare glue etc",
        "requires": "mm10_1_4"
      }
    ],
    "procedure": [
      "Take cardboard of a convenient size and paste a graph paper on it.",
      "Consider a quadratic polynomial f (x) = ax2 + bx + c",
      "Two cases arise:"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 1",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The process depicted can be used for finding the HCF of two or more numbers,\nwhich is known as finding HCF of numbers by Division Method.\n\n98\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The process depicted can be used for finding the HCF of two or more numbers,\nwhich is known as finding HCF of numbers by Division Method.\n\n98\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "a = bq + r (0 ≤ r < b)",
        "HCF × LCM = a × b (2 numbers only!)"
      ],
      "extraFormulas": [
        {
          "label": "Euclid Lemma",
          "expr": "a = bq + r,  0 ≤ r < b  |  HCF(a,b) × LCM(a,b) = a × b"
        }
      ],
      "deepNotes": [
        "Repeatedly replace the larger number by the remainder until remainder hits 0; the last non-zero divisor is the HCF! Visually, it is the largest square tile that perfectly tiles an a × b rectangle."
      ],
      "traps": [
        "Warning: HCF × LCM = product of numbers works for TWO numbers only — NOT generally for three numbers!"
      ],
      "viva": [
        {
          "q": "Find HCF(48, 18) using Euclid's steps.",
          "a": "48 = 18×2 + 12; 18 = 12×1 + 6; 12 = 6×2 + 0 → HCF = 6!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 1.",
        "a": "HCF by Euclid's Division Lemma"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'HCF by Euclid's Division Lemma'.",
        "a": "The process depicted can be used for finding the HCF of two or more numbers,\nwhich is known as finding HCF of numbers by Division Method.\n\n98\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find HCF(48, 18) using Euclid's steps.",
        "a": "48 = 18×2 + 12; 18 = 12×1 + 6; 12 = 6×2 + 0 → HCF = 6!"
      }
    ]
  },
  {
    "id": 2,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Quadratic Polynomial Graph (Parabola)",
    "title": "Quadratic Polynomial Graph (Parabola)",
    "aim": "To draw the graph of a quadratic polynomial y = ax² + bx + c and observe its parabolic shape and zeroes.",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 2,
      "title": "Quadratic Polynomial Graph (Parabola)",
      "unit": 1
    },
    "theory": [
      "A quadratic polynomial has the general form p(x) = ax² + bx + c (where a ≠ 0). Plotting y = p(x) on a Cartesian plane always produces a smooth symmetric U-shaped curve called a parabola.",
      "If a > 0, the parabola opens UPWARD (minimum at vertex). If a < 0, the parabola opens DOWNWARD (maximum at vertex).",
      "The points where the parabola crosses or touches the x-axis give the real zeroes (roots) of the polynomial, governed by the discriminant D = b² − 4ac."
    ],
    "formulas": [
      {
        "label": "Parabola Rules",
        "expr": "D = b² − 4ac  |  α + β = −b/a  |  αβ = c/a"
      }
    ],
    "materials": [
      {
        "id": "mm10_2_0",
        "label": "graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_1",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_2",
        "label": "pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_3",
        "label": "eraser",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_4",
        "label": "pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_5",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_2_0",
        "text": "Prepare graph paper",
        "requires": "mm10_2_0"
      },
      {
        "id": "mc10_2_1",
        "text": "Prepare ruler",
        "requires": "mm10_2_1"
      },
      {
        "id": "mc10_2_2",
        "text": "Prepare pencil",
        "requires": "mm10_2_2"
      },
      {
        "id": "mc10_2_3",
        "text": "Prepare eraser",
        "requires": "mm10_2_3"
      },
      {
        "id": "mc10_2_4",
        "text": "Prepare pen",
        "requires": "mm10_2_4"
      },
      {
        "id": "mc10_2_5",
        "text": "Prepare adhesive",
        "requires": "mm10_2_5"
      }
    ],
    "procedure": [
      "Choose a quadratic polynomial such as y = x² − 2x − 3 (so a = 1 > 0, opens upward).",
      "Prepare a table of x values from −3 to +5 and compute the corresponding y values.",
      "Plot each ordered pair (x, y) on graph paper and join them with a smooth freehand U-shaped curve (never sharp straight lines!).",
      "Read the x-intercepts where y = 0 (here x = −1 and x = 3) — those are the zeroes of the polynomial!"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 2",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity helps in\n1. understanding the geometrical\nrepresentation of a quadratic\npolynomial\n2. finding the number of zeroes of a\nquadratic polynomial."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Points on the graph paper should\nbe joined by a free hand curve\nonly."
    ],
    "applications": [
      "This activity helps in\n1. understanding the geometrical\nrepresentation of a quadratic\npolynomial\n2. finding the number of zeroes of a\nquadratic polynomial."
    ],
    "examGuide": {
      "topics": [
        "Discriminant D = b² − 4ac",
        "Vertex (−b/2a, −D/4a)",
        "Sum & product of zeroes"
      ],
      "extraFormulas": [
        {
          "label": "Parabola Rules",
          "expr": "D = b² − 4ac  |  α + β = −b/a  |  αβ = c/a"
        }
      ],
      "deepNotes": [
        "If a > 0 the parabola opens UPWARD (minimum at vertex); if a < 0 it opens DOWNWARD (maximum at vertex). D > 0 → 2 real roots (crosses x-axis twice); D = 0 → 1 repeated root (touches x-axis); D < 0 → no real roots!"
      ],
      "traps": [
        "If the parabola only touches the x-axis at 1 point, there are STILL two equal zeroes (not one missing zero!)."
      ],
      "viva": [
        {
          "q": "If a quadratic has D = −12, how many times does its graph intersect the x-axis?",
          "a": "Zero times (no real roots)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 2.",
        "a": "Quadratic Polynomial Graph (Parabola)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Quadratic Polynomial Graph (Parabola)'.",
        "a": "This activity helps in\n1. understanding the geometrical\nrepresentation of a quadratic\npolynomial\n2. finding the number of zeroes of a\nquadratic polynomial."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a quadratic has D = −12, how many times does its graph intersect the x-axis?",
        "a": "Zero times (no real roots)."
      }
    ]
  },
  {
    "id": 3,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Consistency of Linear Equations Pair",
    "title": "Consistency of Linear Equations Pair",
    "aim": "Consistency of Linear Pair",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 3,
      "title": "Consistency of Linear Pair",
      "unit": 1
    },
    "theory": [
      "Case I: We obtain the graph The two lines are intersecting at one point P. Co-ordinates of the point P (x,y) give the unique solution for the pair of linear equations (1) and (2). Therefore, the pair of linear equations with 1 1 2 2 a b a b ≠ is consistent and has the unique solution. Case II: We obtain the graph The two lines are coincident. Thus, the pair of linear equations has infinitely many solutions. Therefore, the pair of linear equations with 1 1 1 2 2 2 a b c a b c = = is also consistent as well as dependent. 104 Laboratory Manual Case III: We obtain the graph The two lines are parallel to each other. This pair of equations has no solution, i.e., the pair of equations with 1 1 1 2 2 2 a b c a b c = ≠ is inconsistent."
    ],
    "formulas": [
      {
        "label": "Ratio Test",
        "expr": "a₁/a₂ ≠ b₁/b₂ (Unique) | All equal (Infinite) | c-ratio differs (Parallel)"
      }
    ],
    "materials": [
      {
        "id": "mm10_3_0",
        "label": "pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_3_1",
        "label": "eraser",
        "kind": "apparatus"
      },
      {
        "id": "mm10_3_2",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_3_3",
        "label": "glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_3_0",
        "text": "Prepare pencil",
        "requires": "mm10_3_0"
      },
      {
        "id": "mc10_3_1",
        "text": "Prepare eraser",
        "requires": "mm10_3_1"
      },
      {
        "id": "mc10_3_2",
        "text": "Prepare cardboard",
        "requires": "mm10_3_2"
      },
      {
        "id": "mc10_3_3",
        "text": "Prepare glue",
        "requires": "mm10_3_3"
      }
    ],
    "procedure": [
      "Take a hardboard of a convenient size and paste a white chart paper on it.",
      "Draw a square of side of length x units , on a pink glazed paper and paste it on the hardboard  . Divide it into 36 unit squares with a marker.",
      "Alongwith each side of the square (outside) paste rectangles of green glazed paper of dimensions x × 1, i.e., 6 × 1 and divide each of them into unit squares with the help of a marker .",
      "Draw 4 squares each of side 1 unit on a yellow glazed paper, cut them out and paste each unit square on each corner"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 3",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Conditions of consistency help to check whether a pair of linear equations have\nsolution (s) or not.\nIn case, solutions/solution exist/exists, to find whether the solution is unique\nor the solutions are infinitely many.\n1\n2\na\na\n1\n2\nb\nb\n1\n2\nc\nc\nCase I, II or III\nType of lines\nNumber of\nsolution\nConclusion\nConsistent/\ninconsistent/\ndependent"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Conditions of consistency help to check whether a pair of linear equations have\nsolution (s) or not.\nIn case, solutions/solution exist/exists, to find whether the solution is unique\nor the solutions are infinitely many.\n1\n2\na\na\n1\n2\nb\nb\n1\n2\nc\nc\nCase I, II or III\nType of lines\nNumber of\nsolution\nConclusion\nConsistent/\nin"
    ],
    "examGuide": {
      "topics": [
        "Unique, Infinite & No Solution ratios",
        "Intersecting / Coincident / Parallel"
      ],
      "extraFormulas": [
        {
          "label": "Ratio Test",
          "expr": "a₁/a₂ ≠ b₁/b₂ (Unique) | All equal (Infinite) | c-ratio differs (Parallel)"
        }
      ],
      "deepNotes": [
        "Consistent systems have AT LEAST one solution (unique OR infinitely many). Inconsistent systems are parallel lines (no solution)."
      ],
      "traps": [
        "Check signs carefully after rewriting BOTH equations in standard form ax + by + c = 0!"
      ],
      "viva": [
        {
          "q": "For what k do kx + 2y = 5 and 3x + y = 1 have no solution?",
          "a": "k/3 = 2/1 ≠ 5/1 → k = 6."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 3.",
        "a": "Consistency of Linear Pair"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Consistency of Linear Pair'.",
        "a": "Conditions of consistency help to check whether a pair of linear equations have\nsolution (s) or not.\nIn case, solutions/solution exist/exists, to find whether the solution is unique\nor the solutions are infinitely many.\n1\n2\na\na\n1\n2\nb\nb\n1\n2\nc\nc\nCase I, II or III\nType of lines\nNumber of\nsolution\nConcl"
      },
      {
        "type": "short",
        "source": "end",
        "q": "For what k do kx + 2y = 5 and 3x + y = 1 have no solution?",
        "a": "k/3 = 2/1 ≠ 5/1 → k = 6."
      }
    ]
  },
  {
    "id": 4,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Quadratic Formula / Completing Square",
    "title": "Quadratic Formula / Completing Square",
    "aim": "Maths Activity 4",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 4,
      "title": "Maths Activity 4",
      "unit": 1
    },
    "theory": [
      "The first square represents total area x² + 4x + 4.",
      "The second square represents a total of 64 (60 + 4) unit squares. Thus, x² + 4x + 4 = 64 or (x + 2)2 = (8)2 or (x + 2) = + 8 i.e., x = 6 or x = –10 Since x represents the length of the square, we cannot take x = –10 in this case, though it is also a solution."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 4"
      }
    ],
    "materials": [
      {
        "id": "mm10_4_0",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_2",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_3",
        "label": "marker",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_4",
        "label": "white chart paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_4_0",
        "text": "Prepare glazed papers",
        "requires": "mm10_4_0"
      },
      {
        "id": "mc10_4_1",
        "text": "Prepare adhesive",
        "requires": "mm10_4_1"
      },
      {
        "id": "mc10_4_2",
        "text": "Prepare scissors",
        "requires": "mm10_4_2"
      },
      {
        "id": "mc10_4_3",
        "text": "Prepare marker",
        "requires": "mm10_4_3"
      },
      {
        "id": "mc10_4_4",
        "text": "Prepare white chart paper",
        "requires": "mm10_4_4"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Take two squared papers (graph paper) of suitable size and paste them on the cardboard."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 4",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Quadratic equations are useful in understanding parabolic paths of projectiles\nprojected in the space in any direction."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Quadratic equations are useful in understanding parabolic paths of projectiles\nprojected in the space in any direction."
    ],
    "examGuide": {
      "topics": [
        "Numbers, Polynomials & AP",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 4"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 4?",
          "a": "Maths Activity 4"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 4.",
        "a": "Maths Activity 4"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 4'.",
        "a": "Quadratic equations are useful in understanding parabolic paths of projectiles\nprojected in the space in any direction."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 4?",
        "a": "Maths Activity 4"
      }
    ]
  },
  {
    "id": 5,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Identify Arithmetic Progressions (AP)",
    "title": "Identify Arithmetic Progressions (AP)",
    "aim": "Maths Activity 5",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 5,
      "title": "Maths Activity 5",
      "unit": 1
    },
    "theory": [
      "In , the difference of heights (lengths) of two consecutive strips is not same (uniform). So, it is not an AP.",
      "In , the difference of heights of two consecutive strips is the same (uniform) throughout. So, it is an AP.",
      "The pink colour region looks like a stair case.",
      "Length of 1st stair is 1 unit, length of 2nd stair is 2 units, length of 3rd stair 3 units, and so on, length of 10th stair is 10 units."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 5"
      }
    ],
    "materials": [
      {
        "id": "mm10_5_0",
        "label": "To identify Arithmetic Progressions in some given lists of numbers (patterns). Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_1",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_2",
        "label": "pen/pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_4",
        "label": "squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_5",
        "label": "glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_5_0",
        "text": "Prepare To identify Arithmetic Progressions in some given lists of numbers (patterns). Cardboard",
        "requires": "mm10_5_0"
      },
      {
        "id": "mc10_5_1",
        "text": "Prepare white paper",
        "requires": "mm10_5_1"
      },
      {
        "id": "mc10_5_2",
        "text": "Prepare pen/pencil",
        "requires": "mm10_5_2"
      },
      {
        "id": "mc10_5_3",
        "text": "Prepare scissors",
        "requires": "mm10_5_3"
      },
      {
        "id": "mc10_5_4",
        "text": "Prepare squared paper",
        "requires": "mm10_5_4"
      },
      {
        "id": "mc10_5_5",
        "text": "Prepare glue",
        "requires": "mm10_5_5"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard of a convenient size and paste a coloured paper on it. Draw a rectangle ABCD of length 11 units and breadth 10 units.",
      "Divide this rectangle into unit squares",
      "Starting from upper left-most corner, colour one square, 2 squares and so on as shown in the figure."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 5",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity helps in understanding the\nconcept of arithmetic progression."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Observe that if the left top\ncorners of the strips are joined,\nthey will be in a straight line in\ncase of an AP."
    ],
    "applications": [
      "This activity helps in understanding the\nconcept of arithmetic progression."
    ],
    "examGuide": {
      "topics": [
        "Numbers, Polynomials & AP",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 5"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 5?",
          "a": "Maths Activity 5"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 5.",
        "a": "Maths Activity 5"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 5'.",
        "a": "This activity helps in understanding the\nconcept of arithmetic progression."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 5?",
        "a": "Maths Activity 5"
      }
    ]
  },
  {
    "id": 6,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Sum of First n Natural Numbers",
    "title": "Sum of First n Natural Numbers",
    "aim": "Sum of First n Natural Numbers",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 6,
      "title": "Sum of First n Natural Numbers",
      "unit": 1
    },
    "theory": [
      "Sum of First n Natural Numbers"
    ],
    "formulas": [
      {
        "label": "Gauss Sum",
        "expr": "1 + 2 + ... + n = n(n + 1) / 2"
      }
    ],
    "materials": [
      {
        "id": "mm10_6_0",
        "label": "To find the sum of first n natural numbers. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_1",
        "label": "coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_2",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_3",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_4",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_6_0",
        "text": "Prepare To find the sum of first n natural numbers. Cardboard",
        "requires": "mm10_6_0"
      },
      {
        "id": "mc10_6_1",
        "text": "Prepare coloured papers",
        "requires": "mm10_6_1"
      },
      {
        "id": "mc10_6_2",
        "text": "Prepare white paper",
        "requires": "mm10_6_2"
      },
      {
        "id": "mc10_6_3",
        "text": "Prepare cutter",
        "requires": "mm10_6_3"
      },
      {
        "id": "mc10_6_4",
        "text": "Prepare adhesive",
        "requires": "mm10_6_4"
      }
    ],
    "procedure": [
      "Take a piece of cardboard of a convenient size and paste a white paper on it.",
      "Draw a square of suitable size on it (10 cm × 10 cm).",
      "Divide this square into unit squares.",
      "Fix a thermocol ball in each square with the help of a pin",
      "Enclose the balls as shown in the figure."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 6",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Result (2) may be used to find the sum of first n terms of the list of numbers:\n1. 12, 22, 32, ...\n2. 13, 23, 33, ...\nto be studied in Class XI."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Result (2) may be used to find the sum of first n terms of the list of numbers:\n1. 12, 22, 32, ...\n2. 13, 23, 33, ...\nto be studied in Class XI."
    ],
    "examGuide": {
      "topics": [
        "Gauss pairing trick",
        "Visual staircase proof"
      ],
      "extraFormulas": [
        {
          "label": "Gauss Sum",
          "expr": "1 + 2 + ... + n = n(n + 1) / 2"
        }
      ],
      "deepNotes": [
        "Two identical staircases of height n fit together into an n × (n+1) rectangle — so one staircase has area n(n+1)/2!"
      ],
      "traps": [
        "Odd sum = n²; Even sum = n(n+1); Squares sum = n(n+1)(2n+1)/6!"
      ],
      "viva": [
        {
          "q": "Find the sum of the first 50 natural numbers.",
          "a": "50 × 51 / 2 = 1275."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 6.",
        "a": "Sum of First n Natural Numbers"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Sum of First n Natural Numbers'.",
        "a": "Result (2) may be used to find the sum of first n terms of the list of numbers:\n1. 12, 22, 32, ...\n2. 13, 23, 33, ...\nto be studied in Class XI."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the sum of the first 50 natural numbers.",
        "a": "50 × 51 / 2 = 1275."
      }
    ]
  },
  {
    "id": 7,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Sum of First n Odd Natural Numbers",
    "title": "Sum of First n Odd Natural Numbers",
    "aim": "Maths Activity 7",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 7,
      "title": "Maths Activity 7",
      "unit": 1
    },
    "theory": [
      "Starting from the uppermost right corner, the number of balls in first enclosure (blue colour) = 1 (=1 2), 112 Laboratory Manual the number of balls in first 2 enclosures = 1 + 3 = 4 (=2 2), the number of balls in first 3 enclosures = 1 + 3 + 5 = 9 (=3 2), the number of balls in first 10 enclosures = 1 + 3 + 5 + ... + 19 = 100 (=102). This gives the sum of first ten odd natural numbers. This result can be generalised for the sum of first n odd numbers as: Sn = 1 + 3 + ......... + (2n – 1) = n² (1)"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 7"
      }
    ],
    "materials": [
      {
        "id": "mm10_7_0",
        "label": "To find the sum of the first n odd natural numbers. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_1",
        "label": "thermocol balls",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_2",
        "label": "pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_3",
        "label": "pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_4",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_5",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_6",
        "label": "white paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_7_0",
        "text": "Prepare To find the sum of the first n odd natural numbers. Cardboard",
        "requires": "mm10_7_0"
      },
      {
        "id": "mc10_7_1",
        "text": "Prepare thermocol balls",
        "requires": "mm10_7_1"
      },
      {
        "id": "mc10_7_2",
        "text": "Prepare pins",
        "requires": "mm10_7_2"
      },
      {
        "id": "mc10_7_3",
        "text": "Prepare pencil",
        "requires": "mm10_7_3"
      },
      {
        "id": "mc10_7_4",
        "text": "Prepare ruler",
        "requires": "mm10_7_4"
      },
      {
        "id": "mc10_7_5",
        "text": "Prepare adhesive",
        "requires": "mm10_7_5"
      }
    ],
    "procedure": [
      "Take a piece of cardboard of a convenient size and paste a white paper on it.",
      "Draw a rectangle of suitable size on it (10 cm × 11 cm).",
      "Divide this rectangle into unit squares.",
      "Fix a thermocol ball in each square using a pin as shown in the .",
      "Enclose the balls as shown in the figure."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 7",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The activity is useful in determining formula for the sum of the first n odd\nnatural numbers."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The activity is useful in determining formula for the sum of the first n odd\nnatural numbers."
    ],
    "examGuide": {
      "topics": [
        "Numbers, Polynomials & AP",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 7"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 7?",
          "a": "Maths Activity 7"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 7.",
        "a": "Maths Activity 7"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 7'.",
        "a": "The activity is useful in determining formula for the sum of the first n odd\nnatural numbers."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 7?",
        "a": "Maths Activity 7"
      }
    ]
  },
  {
    "id": 8,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Sum of First n Even Natural Numbers",
    "title": "Sum of First n Even Natural Numbers",
    "aim": "Maths Activity 8",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 8,
      "title": "Maths Activity 8",
      "unit": 1
    },
    "theory": [
      "Starting from the uppermost left corner, 114 Laboratory Manual the number of balls in first enclosure = 2 ( = 1 ×2), the number of balls in first two enclosures = 2 + 4 = 6 ( = 2 ×3), the number of balls in first three enclosures = 2 + 4 + 6 = 12 ( = 3 ×4), \u0001 the number of balls in first six enclosures = 2 + 4 + 6 + 8 + 10 + 12 = 42 (= 6 × 7) the number of balls in first ten enclosures = 2 +4 + 6 + 8 + ... + 20 = 110 (=10 × 11) This gives the sum of first ten even natural numbers. This result can be generalised for the sum of first n even natural numbers as Sn = 2 + 4 + 6 + ... + 2n = n × (n + 1) (1)"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 8"
      }
    ],
    "materials": [
      {
        "id": "mm10_8_0",
        "label": "To find the sum of the first n-even natural numbers. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_1",
        "label": "thermocol balls",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_2",
        "label": "pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_3",
        "label": "pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_4",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_5",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_6",
        "label": "chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_7",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_8_0",
        "text": "Prepare To find the sum of the first n-even natural numbers. Cardboard",
        "requires": "mm10_8_0"
      },
      {
        "id": "mc10_8_1",
        "text": "Prepare thermocol balls",
        "requires": "mm10_8_1"
      },
      {
        "id": "mc10_8_2",
        "text": "Prepare pins",
        "requires": "mm10_8_2"
      },
      {
        "id": "mc10_8_3",
        "text": "Prepare pencil",
        "requires": "mm10_8_3"
      },
      {
        "id": "mc10_8_4",
        "text": "Prepare ruler",
        "requires": "mm10_8_4"
      },
      {
        "id": "mc10_8_5",
        "text": "Prepare white paper",
        "requires": "mm10_8_5"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard of a convenient size and paste a white paper on it. Draw a rectangle ABCD of length (2a+9d) units and breadth 10 units.",
      "Make some rectangular strips of equal length a units and breadth one unit and some strips of length d units and breadth 1 unit, using coloured drawing sheets.",
      "Arrange/paste these strips on the rectangle ABCD"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 8",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The formula Sn = n (n+1) is useful in finding out the sum of the first n even\nnumbers."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The formula Sn = n (n+1) is useful in finding out the sum of the first n even\nnumbers."
    ],
    "examGuide": {
      "topics": [
        "Numbers, Polynomials & AP",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 8"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 8?",
          "a": "Maths Activity 8"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 8.",
        "a": "Maths Activity 8"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 8'.",
        "a": "The formula Sn = n (n+1) is useful in finding out the sum of the first n even\nnumbers."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 8?",
        "a": "Maths Activity 8"
      }
    ]
  },
  {
    "id": 9,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Sum of First n Squares (n(n+1)(2n+1)/6)",
    "title": "Sum of First n Squares (n(n+1)(2n+1)/6)",
    "aim": "Maths Activity 9",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 9,
      "title": "Maths Activity 9",
      "unit": 1
    },
    "theory": [
      "The strips so arranged look like a stair case.",
      "The first stair is of length a units, the second stair is of length a+d (units), third of a+2d units and so on and each is of breadth 1 unit. So, the areas (in sq. units) of these strips are a, a + d, a + 2d, ....., a+9d, respectively. 116 Laboratory Manual",
      "This arrangement of strips gives a pattern a, a + d, a + 2d, a + 3d, ... which is an AP with first term a and the common difference d.",
      "The sum of the areas (in square units) of these strips = a + (a + d) + (a + 2d) + ... + (a + 9d) = 10a + 45d (1)",
      "Area of the designed formed by the stair case = 1 2 (area of rectangle ABCD) = ( )( ) 1 10 2 9 2 a d + = (10a + 45d), which is the same as obtained in (1) above. This shows that the sum of first 10 terms of the AP = ( )( ) 1 10 2 9 2 a d + = ( ) ( ) 1 10 2 10 –1 2 a d + This can be further generalised to find the sum of first n terms of an AP as ( ) 2 –1 2 n n S a n d = +"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 9"
      }
    ],
    "materials": [
      {
        "id": "mm10_9_0",
        "label": "coloured drawing sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm10_9_1",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_9_2",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_9_3",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_9_0",
        "text": "Prepare coloured drawing sheets",
        "requires": "mm10_9_0"
      },
      {
        "id": "mc10_9_1",
        "text": "Prepare white paper",
        "requires": "mm10_9_1"
      },
      {
        "id": "mc10_9_2",
        "text": "Prepare cutter",
        "requires": "mm10_9_2"
      },
      {
        "id": "mc10_9_3",
        "text": "Prepare adhesive",
        "requires": "mm10_9_3"
      }
    ],
    "procedure": [
      "Paste a chart paper on a cardboard of a convenient size.",
      "Paste the graph paper on the chart paper.",
      "Draw the axes X′OX and Y′OY on the graph paper .",
      "Take two points A(a, b) and B(c,d) on the graph paper and join them to get a line segment AB ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 9",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result may be used to find the sum of first n terms of the list of numbers :\n1. 12, 22, 32, ...\n2.\n13, 23, 33, ...\nto be studied in Class XI.\n \n[\n]\n \n[\n]\n \n[\n]"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result may be used to find the sum of first n terms of the list of numbers :\n1. 12, 22, 32, ...\n2.\n13, 23, 33, ...\nto be studied in Class XI.\n \n[\n]\n \n[\n]\n \n[\n]"
    ],
    "examGuide": {
      "topics": [
        "Numbers, Polynomials & AP",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 9"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 9?",
          "a": "Maths Activity 9"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 9.",
        "a": "Maths Activity 9"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 9'.",
        "a": "This result may be used to find the sum of first n terms of the list of numbers :\n1. 12, 22, 32, ...\n2.\n13, 23, 33, ...\nto be studied in Class XI.\n \n[\n]\n \n[\n]\n \n[\n]"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 9?",
        "a": "Maths Activity 9"
      }
    ]
  },
  {
    "id": 10,
    "unit": 1,
    "unitName": "Numbers, Polynomials & AP",
    "subject": "Algebra",
    "book": "10m1",
    "shortTitle": "Distance Formula (Coordinate Plane)",
    "title": "Distance Formula (Coordinate Plane)",
    "aim": "Distance Formula",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 10,
      "title": "Distance Formula",
      "unit": 1
    },
    "theory": [
      "Calculate the distance AB using distance formula.",
      "Measure the distance between the two points A and B using a ruler.",
      "The distance calculated by distance formula and distance measured by the ruler are the same."
    ],
    "formulas": [
      {
        "label": "Distance",
        "expr": "d = √[(x₂ − x₁)² + (y₂ − y₁)²]"
      }
    ],
    "materials": [
      {
        "id": "mm10_10_0",
        "label": "To verify the distance formula by graphical method. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_1",
        "label": "chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_2",
        "label": "graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_3",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_4",
        "label": "pen/pencil and ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_10_0",
        "text": "Prepare To verify the distance formula by graphical method. Cardboard",
        "requires": "mm10_10_0"
      },
      {
        "id": "mc10_10_1",
        "text": "Prepare chart paper",
        "requires": "mm10_10_1"
      },
      {
        "id": "mc10_10_2",
        "text": "Prepare graph paper",
        "requires": "mm10_10_2"
      },
      {
        "id": "mc10_10_3",
        "text": "Prepare glue",
        "requires": "mm10_10_3"
      },
      {
        "id": "mc10_10_4",
        "text": "Prepare pen/pencil and ruler",
        "requires": "mm10_10_4"
      }
    ],
    "procedure": [
      "Distance Formula"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 10",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The distance formula is used in proving a number of results in geometry."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The distance formula is used in proving a number of results in geometry."
    ],
    "examGuide": {
      "topics": [
        "Pythagoras on Cartesian plane",
        "Collinearity & triangle classification"
      ],
      "extraFormulas": [
        {
          "label": "Distance",
          "expr": "d = √[(x₂ − x₁)² + (y₂ − y₁)²]"
        }
      ],
      "deepNotes": [
        "Three points A, B, C are collinear if AB + BC = AC. Check right triangles via Pythagoras, rhombus via 4 equal sides (diagonals unequal), square via 4 equal sides AND equal diagonals!"
      ],
      "traps": [
        "Distance from origin O(0,0) to (x, y) is simply √(x² + y²)."
      ],
      "viva": [
        {
          "q": "Find distance between (−3, 4) and (0, 0).",
          "a": "√(9 + 16) = √25 = 5 units."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 10.",
        "a": "Distance Formula"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Distance Formula'.",
        "a": "The distance formula is used in proving a number of results in geometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find distance between (−3, 4) and (0, 0).",
        "a": "√(9 + 16) = √25 = 5 units."
      }
    ]
  },
  {
    "id": 11,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Section Formula (Internal Division)",
    "title": "Section Formula (Internal Division)",
    "aim": "Section Formula & Midpoint",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 11,
      "title": "Section Formula & Midpoint",
      "unit": 2
    },
    "theory": [
      "Divide the line segment AB internally (in the ratio m:n) at the point C .",
      "Read the coordinates of the point C from the graph paper.",
      "Using section formula, find the coordinates of C.",
      "Coordinates of C obtained from Step 2 and Step 3 are the same."
    ],
    "formulas": [
      {
        "label": "Section Formula",
        "expr": "P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))  |  Centroid = avg of 3 vertices"
      }
    ],
    "materials": [
      {
        "id": "mm10_11_0",
        "label": "To verify section formula by graphical method. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_1",
        "label": "chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_2",
        "label": "graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_3",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_4",
        "label": "geometry box and pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_11_0",
        "text": "Prepare To verify section formula by graphical method. Cardboard",
        "requires": "mm10_11_0"
      },
      {
        "id": "mc10_11_1",
        "text": "Prepare chart paper",
        "requires": "mm10_11_1"
      },
      {
        "id": "mc10_11_2",
        "text": "Prepare graph paper",
        "requires": "mm10_11_2"
      },
      {
        "id": "mc10_11_3",
        "text": "Prepare glue",
        "requires": "mm10_11_3"
      },
      {
        "id": "mc10_11_4",
        "text": "Prepare geometry box and pen/pencil",
        "requires": "mm10_11_4"
      }
    ],
    "procedure": [
      "Take a cardboard of convenient size and paste a chart paper on it .",
      "Paste a graph paper on the chart paper.",
      "Draw the axes X′OX and Y′OY on the graph paper ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 11",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This formula is used to find the centroid of a triangle in geometry, vector algebra\nand 3–dimensional geometry."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This formula is used to find the centroid of a triangle in geometry, vector algebra\nand 3–dimensional geometry."
    ],
    "examGuide": {
      "topics": [
        "Internal division ratio m:n",
        "Centroid of triangle"
      ],
      "extraFormulas": [
        {
          "label": "Section Formula",
          "expr": "P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n))  |  Centroid = avg of 3 vertices"
        }
      ],
      "deepNotes": [
        "Notice the cross-multiplication pattern: ratio m multiplies the FAR point (x₂, y₂) and n multiplies (x₁, y₁)! When m = n = 1, it reduces to the midpoint formula."
      ],
      "traps": [
        "Don't accidentally pair m with x₁ — always cross-multiply!"
      ],
      "viva": [
        {
          "q": "Find midpoint of (2, −6) and (8, 4).",
          "a": "((2+8)/2, (−6+4)/2) = (5, −1)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 11.",
        "a": "Section Formula & Midpoint"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Section Formula & Midpoint'.",
        "a": "This formula is used to find the centroid of a triangle in geometry, vector algebra\nand 3–dimensional geometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find midpoint of (2, −6) and (8, 4).",
        "a": "((2+8)/2, (−6+4)/2) = (5, −1)."
      }
    ]
  },
  {
    "id": 12,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Area of Triangle (Coordinates)",
    "title": "Area of Triangle (Coordinates)",
    "aim": "Maths Activity 12",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 12,
      "title": "Maths Activity 12",
      "unit": 2
    },
    "theory": [
      "Calculate the area of the triangle ABC using the formula: Area = ( ) ( ) ( ) 1 2 3 2 3 1 3 1 2 1 – – – 2 x y y x y y x y y + + .",
      "Find the area of the triangle ABC by counting the number of squares enclosed in it in the following way: (i) take a complete square as 1 (ii) take more than half a square as 1 (iii) take half a square as 1 2 (iv) ignore the squares which are less than half a square.",
      "Area calculated from formula and by actually counting the squares is nearly the same [see steps 1 and 2]. [ ]"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 12"
      }
    ],
    "materials": [
      {
        "id": "mm10_12_0",
        "label": "To verify the formula for the area of a triangle by graphical method. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_1",
        "label": "chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_2",
        "label": "graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_3",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_4",
        "label": "pen/pencil and ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_12_0",
        "text": "Prepare To verify the formula for the area of a triangle by graphical method. Cardboard",
        "requires": "mm10_12_0"
      },
      {
        "id": "mc10_12_1",
        "text": "Prepare chart paper",
        "requires": "mm10_12_1"
      },
      {
        "id": "mc10_12_2",
        "text": "Prepare graph paper",
        "requires": "mm10_12_2"
      },
      {
        "id": "mc10_12_3",
        "text": "Prepare glue",
        "requires": "mm10_12_3"
      },
      {
        "id": "mc10_12_4",
        "text": "Prepare pen/pencil and ruler",
        "requires": "mm10_12_4"
      }
    ],
    "procedure": [
      "Take a coloured paper/chart paper. Cut out two triangles ABC and PQR with their corresponding angles equal."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 12",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The formula for the area of the triangle is useful in various results in geometry\nsuch as checking collinearity of three points, calculating area of a triangle/\nquadrilateral/polygon.\n\n124\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The formula for the area of the triangle is useful in various results in geometry\nsuch as checking collinearity of three points, calculating area of a triangle/\nquadrilateral/polygon.\n\n124\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 12"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 12?",
          "a": "Maths Activity 12"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 12.",
        "a": "Maths Activity 12"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 12'.",
        "a": "The formula for the area of the triangle is useful in various results in geometry\nsuch as checking collinearity of three points, calculating area of a triangle/\nquadrilateral/polygon.\n\n124\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 12?",
        "a": "Maths Activity 12"
      }
    ]
  },
  {
    "id": 13,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Similarity Criteria of Triangles",
    "title": "Similarity Criteria of Triangles",
    "aim": "Maths Activity 13",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 13,
      "title": "Maths Activity 13",
      "unit": 2
    },
    "theory": [
      "Maths Activity 13"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 13"
      }
    ],
    "materials": [
      {
        "id": "mm10_13_0",
        "label": "To establish the criteria for similarity of two triangles. Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_1",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_2",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_3",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_4",
        "label": "geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_13_0",
        "text": "Prepare To establish the criteria for similarity of two triangles. Coloured papers",
        "requires": "mm10_13_0"
      },
      {
        "id": "mc10_13_1",
        "text": "Prepare glue",
        "requires": "mm10_13_1"
      },
      {
        "id": "mc10_13_2",
        "text": "Prepare sketch pen",
        "requires": "mm10_13_2"
      },
      {
        "id": "mc10_13_3",
        "text": "Prepare cutter",
        "requires": "mm10_13_3"
      },
      {
        "id": "mc10_13_4",
        "text": "Prepare geometry box",
        "requires": "mm10_13_4"
      }
    ],
    "procedure": [
      "Take two wooden strips say AB and CD.",
      "Join both the strips intersecting each other at right angles at the point O .",
      "Fix five nails at equal distances on each of the strips (on both sides of O) and name them, say A1, A², ......., A5, B1, B², ......., B5, C1, C², ......., C5 and D1, D², ......., D5 ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 13",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The concept of similarity is useful in reducing or enlarging images or pictures\nof objects.\n\n130\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The concept of similarity is useful in reducing or enlarging images or pictures\nof objects.\n\n130\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 13"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 13?",
          "a": "Maths Activity 13"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 13.",
        "a": "Maths Activity 13"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 13'.",
        "a": "The concept of similarity is useful in reducing or enlarging images or pictures\nof objects.\n\n130\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 13?",
        "a": "Maths Activity 13"
      }
    ]
  },
  {
    "id": 14,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "System of Similar Squares",
    "title": "System of Similar Squares",
    "aim": "Maths Activity 14",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 14,
      "title": "Maths Activity 14",
      "unit": 2
    },
    "theory": [
      "On each of the strips AB and CD, nails are positioned equidistant to each other, such that A1A2 = A2A3 = A3A4 = A4A5, B1B2 = B2B3 = B3B4 = B4B5 C1C2 = C2C3 = C3C4 = C4C5, D1D2 = D2D3 = D3D4 = D4D5",
      "Now in any one quadrilateral say A4C4B4D4 . A4O = OB4 = 4 units. Also, D4O = OC4 = 4 units, where 1 unit = distance between two consecutive nails. Therefore, diagonals bisect each other. Therefore, A4C4B4D4 is a parallelogram. Moreover, A4B4 = C4D4 = 4 × 2 = 8 units, i.e., diagonals are equal to each other. In addition to this, A4B4 is perpendicular to C4D4 (The strips are perpendicular to each other). Therefore, A4C4B4D4 is a square. 132 Laboratory Manual Similarly, we can say that A1C1B1D1, A2C2B2D2, A3C3B3D3 and A5C5B5D5 are all squares.",
      "Now to show similarity of squares , measure A1C1, A2C2, A3C3, A4C4, A5C5, C1B1, C2B2, C3B3, C4B4, C5B5 and so on. Also, find ratios of their corresponding sides such as 2 2 2 2 3 3 3 3 A C C B , A C C B , ..."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 14"
      }
    ],
    "materials": [
      {
        "id": "mm10_14_0",
        "label": "To draw a system of similar squares",
        "kind": "apparatus"
      },
      {
        "id": "mm10_14_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_14_2",
        "label": "hammer",
        "kind": "apparatus"
      },
      {
        "id": "mm10_14_3",
        "label": "nails",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_14_0",
        "text": "Prepare To draw a system of similar squares",
        "requires": "mm10_14_0"
      },
      {
        "id": "mc10_14_1",
        "text": "Prepare adhesive",
        "requires": "mm10_14_1"
      },
      {
        "id": "mc10_14_2",
        "text": "Prepare hammer",
        "requires": "mm10_14_2"
      },
      {
        "id": "mc10_14_3",
        "text": "Prepare nails",
        "requires": "mm10_14_3"
      }
    ],
    "procedure": [
      "Take three wooden strips say P, Q, R and cut one end of each strip . Using adhesive/tape, join three ends of each strip such that they all lie in different directions .",
      "Fix five nails at equal distances on each of the strips and name them P1, P², ..., P5, Q1, Q², ..., Q5 and R1, R², ..., R5 on strips P, Q and R, respectively ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 14",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Concept of similarity can be used\nin enlargement or reduction of\nimages like maps in atlas and also in\nmaking photographs of different\nsizes from the same negative."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "By taking the lengths of the two\ndiagonals unequal and angle\nbetween the strips other than a\nright angle, we can obtain similar\nparallelograms/rectangles by\nadopting the same procedure.\nPRECAUTIONS\n1. Care should be taken while\nusing nails and hammer.\n2. Nails should be fixed at equal\ndistances."
    ],
    "applications": [
      "Concept of similarity can be used\nin enlargement or reduction of\nimages like maps in atlas and also in\nmaking photographs of different\nsizes from the same negative."
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 14"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 14?",
          "a": "Maths Activity 14"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 14.",
        "a": "Maths Activity 14"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 14'.",
        "a": "Concept of similarity can be used\nin enlargement or reduction of\nimages like maps in atlas and also in\nmaking photographs of different\nsizes from the same negative."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 14?",
        "a": "Maths Activity 14"
      }
    ]
  },
  {
    "id": 15,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "System of Similar Triangles",
    "title": "System of Similar Triangles",
    "aim": "Maths Activity 15",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 15,
      "title": "Maths Activity 15",
      "unit": 2
    },
    "theory": [
      "Three wooden strips are fixed at some particular angles.",
      "On each of the strips P, Q, R, nails are positioned at equal distances such that P1P2=P2P3=P3P4=P4P5 on strip P and similarly Q1Q2=Q2Q3=Q3Q4=Q4Q5 and R1R2=R2R3=R3R4=R4R5 on strip Q and R, respectively.",
      "Now take any two triangles say P1Q1R1 and P5Q5R5. Measure the sides P1Q1, P5Q5, P1R1, P5R5, R1Q1 and R5Q5.",
      "Find the ratios 1 1 5 5 PQ P Q , 1 1 5 5 PR P R and 1 1 5 5 R Q R Q .",
      "Observe that 1 1 1 1 1 1 5 5 5 5 5 5 PQ PR R Q P Q P R R Q = = Thus, ∆P1Q1R ~ P5Q5R5 (SSS similarity criterion)",
      "It can be easily shown that any two triangles formed on Y shaped strips are similar."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 15"
      }
    ],
    "materials": [
      {
        "id": "mm10_15_0",
        "label": "To draw a system of similar triangles",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_2",
        "label": "nails",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_3",
        "label": "cello-tape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_4",
        "label": "hammer",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_15_0",
        "text": "Prepare To draw a system of similar triangles",
        "requires": "mm10_15_0"
      },
      {
        "id": "mc10_15_1",
        "text": "Prepare adhesive",
        "requires": "mm10_15_1"
      },
      {
        "id": "mc10_15_2",
        "text": "Prepare nails",
        "requires": "mm10_15_2"
      },
      {
        "id": "mc10_15_3",
        "text": "Prepare cello-tape",
        "requires": "mm10_15_3"
      },
      {
        "id": "mc10_15_4",
        "text": "Prepare hammer",
        "requires": "mm10_15_4"
      }
    ],
    "procedure": [
      "Cut a piece of hardboard of a convenient size and paste a white paper on it."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 15",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "1. Concept of similarity can be used in\nreducing or enlarging images (like maps\nin atlas) and also in making photographs\nof different sizes from the same negative.\n2. Using the concept of similarity, unknown\ndimensions of an object can be determined\nusing a similar object with known\ndimensions.\n3. Using concept of similarity and length of the shadow of pole in sunlight,\nheight of a pole can be fou"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "By winding a thread at suitable\nnails, we can obtain non-\nequilateral similar triangles also.\n\n136\nLaboratory Manual"
    ],
    "applications": [
      "1. Concept of similarity can be used in\nreducing or enlarging images (like maps\nin atlas) and also in making photographs\nof different sizes from the same negative.\n2. Using the concept of similarity, unknown\ndimensions of an object can be determined\nusing a similar object with known\ndimensions.\n3. Using concept of simi"
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 15"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 15?",
          "a": "Maths Activity 15"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 15.",
        "a": "Maths Activity 15"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 15'.",
        "a": "1. Concept of similarity can be used in\nreducing or enlarging images (like maps\nin atlas) and also in making photographs\nof different sizes from the same negative.\n2. Using the concept of similarity, unknown\ndimensions of an object can be determined\nusing a similar object with known\ndimensions.\n3. U"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 15?",
        "a": "Maths Activity 15"
      }
    ]
  },
  {
    "id": 16,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Basic Proportionality Theorem (Thales)",
    "title": "Basic Proportionality Theorem (Thales)",
    "aim": "Basic Proportionality Theorem (Thales)",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 16,
      "title": "Basic Proportionality Theorem (Thales)",
      "unit": 2
    },
    "theory": [
      "Set the scale on vertical strips parallel to the base QR of D PQR, say at the points E and F. Measure the distances PE and EQ and also measure the distance PF and FR. It can be easily verified that PE PF EQ FR = This verifies Basic Proportionality Theorem (Thales theorem).",
      "Repeat the activity as stated above, sliding the scale up and down parallel to the base of the triangle PQR and verify the Thales theorem for different positions of the scales. 138 Laboratory Manual"
    ],
    "formulas": [
      {
        "label": "BPT / Thales",
        "expr": "AD/DB = AE/EC   ⇔   AD/AB = AE/AC = DE/BC"
      }
    ],
    "materials": [
      {
        "id": "mm10_16_0",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_1",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_2",
        "label": "hammer",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_3",
        "label": "nails",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_4",
        "label": "bard board",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_5",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_6",
        "label": "pulleys",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_7",
        "label": "thread",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_16_0",
        "text": "Prepare cutter",
        "requires": "mm10_16_0"
      },
      {
        "id": "mc10_16_1",
        "text": "Prepare adhesive",
        "requires": "mm10_16_1"
      },
      {
        "id": "mc10_16_2",
        "text": "Prepare hammer",
        "requires": "mm10_16_2"
      },
      {
        "id": "mc10_16_3",
        "text": "Prepare nails",
        "requires": "mm10_16_3"
      },
      {
        "id": "mc10_16_4",
        "text": "Prepare bard board",
        "requires": "mm10_16_4"
      },
      {
        "id": "mc10_16_5",
        "text": "Prepare white paper",
        "requires": "mm10_16_5"
      }
    ],
    "procedure": [
      "Take a coloured paper of size 15 cm × 15 cm.",
      "On a white paper, draw a triangle ABC.",
      "Divide the side AB of ∆ABC into some equal parts [say 4 parts].",
      "Through the points of division, draw line segments parallel to BC and through points of division of AC, draw line segments parallel to AB ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 16",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "The theorem can be used to establish various criteria of similarity of triangles.\nIt can also be used for constructing a polygon similar to a given polygon with a\ngiven scale factor."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "The theorem can be used to establish various criteria of similarity of triangles.\nIt can also be used for constructing a polygon similar to a given polygon with a\ngiven scale factor."
    ],
    "examGuide": {
      "topics": [
        "DE ∥ BC ⇒ AD/DB = AE/EC",
        "Corollaries & converse"
      ],
      "extraFormulas": [
        {
          "label": "BPT / Thales",
          "expr": "AD/DB = AE/EC   ⇔   AD/AB = AE/AC = DE/BC"
        }
      ],
      "deepNotes": [
        "Any line parallel to one side of a triangle divides the other two sides proportionally. The Midpoint Theorem is just the special case where AD/DB = 1:1, giving DE = ½ BC!"
      ],
      "traps": [
        "Careful: AD/DB ≠ DE/BC! You MUST compare whole side AD/AB = DE/BC when finding the parallel segment DE."
      ],
      "viva": [
        {
          "q": "In △ABC, DE∥BC with AD=3, DB=6, AE=2. Find EC.",
          "a": "3/6 = 2/EC → EC = 4."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 16.",
        "a": "Basic Proportionality Theorem (Thales)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Basic Proportionality Theorem (Thales)'.",
        "a": "The theorem can be used to establish various criteria of similarity of triangles.\nIt can also be used for constructing a polygon similar to a given polygon with a\ngiven scale factor."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In △ABC, DE∥BC with AD=3, DB=6, AE=2. Find EC.",
        "a": "3/6 = 2/EC → EC = 4."
      }
    ]
  },
  {
    "id": 17,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Ratio of Areas of Similar Triangles",
    "title": "Ratio of Areas of Similar Triangles",
    "aim": "Maths Activity 17",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 17,
      "title": "Maths Activity 17",
      "unit": 2
    },
    "theory": [
      "∆AFH contains 4 congruent triangles, with base FH = 2DE.",
      "∆AIL contains 9 congruent triangles, with base IL = 3 DE = 3 2 FH.",
      "In ∆ABC, base BC = 4DE = 2 FH = 4 3 IL.",
      "∆ADE ~ ∆AFH ~ ∆AIL ~ ∆ABC",
      "2 ar( AFH) 4 FH ar( ADE) 1 DE ∆ = = ∆ . 2 ar( AIL) 9 IL ar( AFH) 4 FH ∆ = = ∆ . 2 ar( ABC) 16 BC ar( AFH) 4 FH ∆ = = ∆ Therefore, areas of similar triangles are proportional to ratio of the squares of their corresponding sides."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 17"
      }
    ],
    "materials": [
      {
        "id": "mm10_17_0",
        "label": "To find the relationship between areas and sides of similar triangles. Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_1",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_2",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_3",
        "label": "scissors/cutters",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_4",
        "label": "white paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_17_0",
        "text": "Prepare To find the relationship between areas and sides of similar triangles. Coloured papers",
        "requires": "mm10_17_0"
      },
      {
        "id": "mc10_17_1",
        "text": "Prepare glue",
        "requires": "mm10_17_1"
      },
      {
        "id": "mc10_17_2",
        "text": "Prepare geometry box",
        "requires": "mm10_17_2"
      },
      {
        "id": "mc10_17_3",
        "text": "Prepare scissors/cutters",
        "requires": "mm10_17_3"
      },
      {
        "id": "mc10_17_4",
        "text": "Prepare white paper",
        "requires": "mm10_17_4"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Make a triangle (equilateral) on a coloured paper of side x units and cut it out . Call it a unit triangle.",
      "Make sufficient number of triangles congruent to the unit triangle using coloured papers."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 17",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result is useful in comparing the areas of two similar figures.\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n\n142\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result is useful in comparing the areas of two similar figures.\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n\n142\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 17"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 17?",
          "a": "Maths Activity 17"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 17.",
        "a": "Maths Activity 17"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 17'.",
        "a": "This result is useful in comparing the areas of two similar figures.\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n\n142\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 17?",
        "a": "Maths Activity 17"
      }
    ]
  },
  {
    "id": 18,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Ratio of Sides & Perimeters (Similar)",
    "title": "Ratio of Sides & Perimeters (Similar)",
    "aim": "Maths Activity 18",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 18,
      "title": "Maths Activity 18",
      "unit": 2
    },
    "theory": [
      "∆ABC and ∆PQR are similar. Side BC of ∆ABC = (x + x + x + x) units = 4x units Side QR of ∆PQR = 5x units Ratio of the corresponding sides of ∆ABC and ∆PQR is BC 4 4 QR 5 5 x x = = Area of ∆ABC = 16 unit triangles Area of ∆PQR = 25 unit triangles Ratio of the areas of ∆ABC and ∆PQR = 2 2 16 4 25 5 = = Ratios of the square of corresponding sides of ∆ABC and ∆PQR"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 18"
      }
    ],
    "materials": [
      {
        "id": "mm10_18_0",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_18_1",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_18_2",
        "label": "white paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_18_3",
        "label": "cardboard",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_18_0",
        "text": "Prepare geometry box",
        "requires": "mm10_18_0"
      },
      {
        "id": "mc10_18_1",
        "text": "Prepare sketch pen",
        "requires": "mm10_18_1"
      },
      {
        "id": "mc10_18_2",
        "text": "Prepare white paper",
        "requires": "mm10_18_2"
      },
      {
        "id": "mc10_18_3",
        "text": "Prepare cardboard",
        "requires": "mm10_18_3"
      }
    ],
    "procedure": [
      "Take a cut-out of the given quadrilateral ABCD from a coloured chart paper and paste it on another chart paper .",
      "Divide the base (here AB) of the quadrilateral ABCD internally in the ratio (given by scale factor) at P .",
      "With the help of ruler (scale), join the diagonal AC of the quadrilateral ABCD.",
      "From P, draw a line-segment PQ||BC, with the help of compasses (set squares or paper folding) meeting AC at R ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 18",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result can be used for similar figures other\nthan triangles also, which in turn helps in\npreparing maps for plots etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "This activity can be performed by\ntaking any triangle as a unit\ntriangle.\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟"
    ],
    "applications": [
      "This result can be used for similar figures other\nthan triangles also, which in turn helps in\npreparing maps for plots etc."
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 18"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 18?",
          "a": "Maths Activity 18"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 18.",
        "a": "Maths Activity 18"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 18'.",
        "a": "This result can be used for similar figures other\nthan triangles also, which in turn helps in\npreparing maps for plots etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 18?",
        "a": "Maths Activity 18"
      }
    ]
  },
  {
    "id": 19,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Construct Similar Quadrilateral",
    "title": "Construct Similar Quadrilateral",
    "aim": "Maths Activity 19",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 19,
      "title": "Maths Activity 19",
      "unit": 2
    },
    "theory": [
      "In ∆ABC, PR||BC. Therefore, ∆APR ~ ∆ABC",
      "In ∆ACD, RS||CD. Therefore, ∆ARS ~ ∆ACD",
      "From Steps (1) and (2), quadrilateral APRS ~ quadrilateral ABCD"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 19"
      }
    ],
    "materials": [
      {
        "id": "mm10_19_0",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_1",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_2",
        "label": "eraser",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_3",
        "label": "drawing pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_4",
        "label": "glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_5",
        "label": "pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_6",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_7",
        "label": "tape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_19_0",
        "text": "Prepare geometry box",
        "requires": "mm10_19_0"
      },
      {
        "id": "mc10_19_1",
        "text": "Prepare cutter",
        "requires": "mm10_19_1"
      },
      {
        "id": "mc10_19_2",
        "text": "Prepare eraser",
        "requires": "mm10_19_2"
      },
      {
        "id": "mc10_19_3",
        "text": "Prepare drawing pins",
        "requires": "mm10_19_3"
      },
      {
        "id": "mc10_19_4",
        "text": "Prepare glue",
        "requires": "mm10_19_4"
      },
      {
        "id": "mc10_19_5",
        "text": "Prepare pins",
        "requires": "mm10_19_5"
      }
    ],
    "procedure": [
      "Take a glazed paper and draw a right angled triangle whose base is ‘b’ units and perpendicular is ‘a’ units",
      "Take another glazed paper and draw a right angled triangle whose base is ‘a’ units and perpendicular is ‘b’ units"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 19",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity can be used in day to day life in making pictures (photographs) of\nsame object in different sizes.\n\n148\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This activity can be used in day to day life in making pictures (photographs) of\nsame object in different sizes.\n\n148\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Coords, Similarity & Pythagoras",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 19"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 19?",
          "a": "Maths Activity 19"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 19.",
        "a": "Maths Activity 19"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 19'.",
        "a": "This activity can be used in day to day life in making pictures (photographs) of\nsame object in different sizes.\n\n148\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 19?",
        "a": "Maths Activity 19"
      }
    ]
  },
  {
    "id": 20,
    "unit": 2,
    "unitName": "Coords, Similarity & Pythagoras",
    "subject": "Geometry",
    "book": "10m2",
    "shortTitle": "Pythagoras Theorem (Cut-Out Proof)",
    "title": "Pythagoras Theorem (Cut-Out Proof)",
    "aim": "Pythagoras Theorem",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 20,
      "title": "Pythagoras Theorem",
      "unit": 2
    },
    "theory": [
      "∆DPC is right angled at P.",
      "Area of 1 APD= 2 ba ∆ sq. units. Area of 1 PBC= 2 ab ∆ sq. units. Area of 2 1 PCD= 2 c ∆ sq. units.",
      "Area of the trapezium ABCD = ar(∆APD) + ar(∆PBC) + ar(∆PCD) So, ( )( ) 2 1 1 1 1 2 2 2 2 a b a b ab ab c + + = + + ⎛ ⎝⎜ ⎞ ⎠⎟ ⎛ ⎝⎜ ⎞ ⎠⎟ 150 Laboratory Manual i.e., (a+b)2 = (ab + ab + c²) i.e., a² + b² + 2ab= (ab + ab + c²) i.e., a² + b² = c² Hence, Pythagoras theorem is verified."
    ],
    "formulas": [
      {
        "label": "Pythagoras",
        "expr": "h² = p² + b²   |   Triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25)"
      }
    ],
    "materials": [
      {
        "id": "mm10_20_0",
        "label": "To verify Pythagoras Theorem. Chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_1",
        "label": "glazed papers of different colours",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_2",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_4",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_20_0",
        "text": "Prepare To verify Pythagoras Theorem. Chart paper",
        "requires": "mm10_20_0"
      },
      {
        "id": "mc10_20_1",
        "text": "Prepare glazed papers of different colours",
        "requires": "mm10_20_1"
      },
      {
        "id": "mc10_20_2",
        "text": "Prepare geometry box",
        "requires": "mm10_20_2"
      },
      {
        "id": "mc10_20_3",
        "text": "Prepare scissors",
        "requires": "mm10_20_3"
      },
      {
        "id": "mc10_20_4",
        "text": "Prepare adhesive",
        "requires": "mm10_20_4"
      }
    ],
    "procedure": [
      "Pythagoras Theorem"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 20",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Whenever two, out of the three sides, of a right triangle are given, the third side\ncan be found out by using Pythagoras theorem."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Whenever two, out of the three sides, of a right triangle are given, the third side\ncan be found out by using Pythagoras theorem."
    ],
    "examGuide": {
      "topics": [
        "a² + b² = c²",
        "Pythagorean triplets",
        "Converse check"
      ],
      "extraFormulas": [
        {
          "label": "Pythagoras",
          "expr": "h² = p² + b²   |   Triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25)"
        }
      ],
      "deepNotes": [
        "Scaling any primitive triplet gives infinite more triplets — e.g. (3,4,5)×3 = (9,12,15). For a right triangle, the largest side MUST always be tested as the hypotenuse!"
      ],
      "traps": [
        "If a² + b² > c², triangle is ACUTE; if a² + b² < c², triangle is OBTUSE."
      ],
      "viva": [
        {
          "q": "Is (7, 24, 25) a right triangle?",
          "a": "7² + 24² = 49 + 576 = 625 = 25² → Yes!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 20.",
        "a": "Pythagoras Theorem"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Pythagoras Theorem'.",
        "a": "Whenever two, out of the three sides, of a right triangle are given, the third side\ncan be found out by using Pythagoras theorem."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Is (7, 24, 25) a right triangle?",
        "a": "7² + 24² = 49 + 576 = 625 = 25² → Yes!"
      }
    ]
  },
  {
    "id": 21,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Pythagoras Theorem (Alternative Proof)",
    "title": "Pythagoras Theorem (Alternative Proof)",
    "aim": "Maths Activity 21",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 21,
      "title": "Maths Activity 21",
      "unit": 3
    },
    "theory": [
      "Area of one right angled triangle = 1 sq.units 2 ab Area of four right angled triangles = 1 4 sq.units 2 ab × = 2ab sq. units. Area of the square of side (a – b) units = (a – b)2 sq. units = (a² – 2ab + b²) sq. units.",
      "Area of the square PQRS of side c units = c² sq. units. Therefore, c² = 2ab + a² – 2ab + b² or c² = a² + b². Hence, the verification of Pythagoras theorem."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 21"
      }
    ],
    "materials": [
      {
        "id": "mm10_21_0",
        "label": "To verify Pythagoras theorem by Bhaskara method. Chart papers of different colours",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_1",
        "label": "glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_2",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_3",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_4",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_21_0",
        "text": "Prepare To verify Pythagoras theorem by Bhaskara method. Chart papers of different colours",
        "requires": "mm10_21_0"
      },
      {
        "id": "mc10_21_1",
        "text": "Prepare glazed papers",
        "requires": "mm10_21_1"
      },
      {
        "id": "mc10_21_2",
        "text": "Prepare geometry box",
        "requires": "mm10_21_2"
      },
      {
        "id": "mc10_21_3",
        "text": "Prepare scissors",
        "requires": "mm10_21_3"
      },
      {
        "id": "mc10_21_4",
        "text": "Prepare adhesive",
        "requires": "mm10_21_4"
      }
    ],
    "procedure": [
      "Take a coloured chart paper of a convenient size and draw a circle of a suitable radius on it. Cut out this circle and paste it on a cardboard.",
      "Take points P, Q and R on the circle .",
      "Through the points P, Q and R form a number of creases and select those which touch the circle. These creases will be tangents to the circle."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 21",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Whenever two, out of the three sides of a right triangle are given, the third side\ncan be found out by using Pythagoras theorem."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Whenever two, out of the three sides of a right triangle are given, the third side\ncan be found out by using Pythagoras theorem."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 21"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 21?",
          "a": "Maths Activity 21"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 21.",
        "a": "Maths Activity 21"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 21'.",
        "a": "Whenever two, out of the three sides of a right triangle are given, the third side\ncan be found out by using Pythagoras theorem."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 21?",
        "a": "Maths Activity 21"
      }
    ]
  },
  {
    "id": 22,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Tangent ⊥ Radius at Point of Contact",
    "title": "Tangent ⊥ Radius at Point of Contact",
    "aim": "Maths Activity 22",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 22,
      "title": "Maths Activity 22",
      "unit": 3
    },
    "theory": [
      "Take triangles POP1 and POP2 Clearly OP1 > OP, OP² > OP. In fact, OP is less than any other line segment joining O to any point on BC other than P, i.e., OP is the shortest of all these. Therefore, OP ⊥ BC. Hence, tangent to the circle at a point is perpendicular to the radius through that point. Similarly, it can be shown that OQ ⊥ AC and OR ⊥ AB."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 22"
      }
    ],
    "materials": [
      {
        "id": "mm10_22_0",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_22_1",
        "label": "scissors/cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_22_2",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_22_3",
        "label": "cardboard",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_22_0",
        "text": "Prepare adhesive",
        "requires": "mm10_22_0"
      },
      {
        "id": "mc10_22_1",
        "text": "Prepare scissors/cutter",
        "requires": "mm10_22_1"
      },
      {
        "id": "mc10_22_2",
        "text": "Prepare geometry box",
        "requires": "mm10_22_2"
      },
      {
        "id": "mc10_22_3",
        "text": "Prepare cardboard",
        "requires": "mm10_22_3"
      }
    ],
    "procedure": [
      "Take a cardboard of a suitable size and paste a coloured sheet on it.",
      "Draw a circle of suitable radius on a coloured sheet and cut it out ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 22",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result can be used in proving various other results of geometry."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result can be used in proving various other results of geometry."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 22"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 22?",
          "a": "Maths Activity 22"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 22.",
        "a": "Maths Activity 22"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 22'.",
        "a": "This result can be used in proving various other results of geometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 22?",
        "a": "Maths Activity 22"
      }
    ]
  },
  {
    "id": 23,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Number of Tangents from a Point",
    "title": "Number of Tangents from a Point",
    "aim": "Maths Activity 23",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 23,
      "title": "Maths Activity 23",
      "unit": 3
    },
    "theory": [
      "If the point P is outside the circle, there are two tangents PA and PB",
      "If the point P is on the circle, there is only one tangent at P .",
      "If the point P is inside the circle, there is no tangent at P to the circle. ."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 23"
      }
    ],
    "materials": [
      {
        "id": "mm10_23_0",
        "label": "To find the number of tangents from a point to a circle. Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_1",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_2",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_3",
        "label": "different coloured sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_4",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_23_0",
        "text": "Prepare To find the number of tangents from a point to a circle. Cardboard",
        "requires": "mm10_23_0"
      },
      {
        "id": "mc10_23_1",
        "text": "Prepare geometry box",
        "requires": "mm10_23_1"
      },
      {
        "id": "mc10_23_2",
        "text": "Prepare cutter",
        "requires": "mm10_23_2"
      },
      {
        "id": "mc10_23_3",
        "text": "Prepare different coloured sheets",
        "requires": "mm10_23_3"
      },
      {
        "id": "mc10_23_4",
        "text": "Prepare adhesive",
        "requires": "mm10_23_4"
      }
    ],
    "procedure": [
      "Draw a circle of any radius, say a units, with centre O on a coloured glazed paper of a convenient size .",
      "Take any point P outside the circle.",
      "Place a ruler touching the point P and the circle, lift the paper and fold it to create a crease passing through P ."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 23",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This activity is useful in verifying the property that the lengths of the two tangents\ndrawn from an external point are equal."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This activity is useful in verifying the property that the lengths of the two tangents\ndrawn from an external point are equal."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 23"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 23?",
          "a": "Maths Activity 23"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 23.",
        "a": "Maths Activity 23"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 23'.",
        "a": "This activity is useful in verifying the property that the lengths of the two tangents\ndrawn from an external point are equal."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 23?",
        "a": "Maths Activity 23"
      }
    ]
  },
  {
    "id": 24,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Equal Lengths of External Tangents",
    "title": "Equal Lengths of External Tangents",
    "aim": "Lengths of Two Tangents from External Point",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 24,
      "title": "Lengths of Two Tangents from External Point",
      "unit": 3
    },
    "theory": [
      "Fold the circle along OP.",
      "We observe that Q coincides with R. Therefore, QP = RP, i.e., length of the tangent QP = length of the tangent RP. This verifies the result."
    ],
    "formulas": [
      {
        "label": "Tangent Properties",
        "expr": "PA = PB  |  ∠OAP = ∠OBP = 90°  |  ∠APB + ∠AOB = 180°"
      }
    ],
    "materials": [
      {
        "id": "mm10_24_0",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_24_1",
        "label": "sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_24_2",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_24_3",
        "label": "cutter and glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_24_0",
        "text": "Prepare geometry box",
        "requires": "mm10_24_0"
      },
      {
        "id": "mc10_24_1",
        "text": "Prepare sketch pen",
        "requires": "mm10_24_1"
      },
      {
        "id": "mc10_24_2",
        "text": "Prepare scissors",
        "requires": "mm10_24_2"
      },
      {
        "id": "mc10_24_3",
        "text": "Prepare cutter and glue",
        "requires": "mm10_24_3"
      }
    ],
    "procedure": [
      "Place a table on the ground of a school.",
      "Place a clinometer (a stand fitted with 0º–360º protractor and a straw whose central line coincides with 0º–360º line) on the table.",
      "Now face it towards the building of the school.",
      "Peep out through the straw to the top of the school building and note the angle (θ) through which the protractor turns from 0º–360º line."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 24",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result is useful in solving problems in geometry and mensuration.\n\n160\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This result is useful in solving problems in geometry and mensuration.\n\n160\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "PA = PB proof via RHS congruence",
        "Tangent ⊥ radius"
      ],
      "extraFormulas": [
        {
          "label": "Tangent Properties",
          "expr": "PA = PB  |  ∠OAP = ∠OBP = 90°  |  ∠APB + ∠AOB = 180°"
        }
      ],
      "deepNotes": [
        "Tangents drawn from an external point P to a circle are ALWAYS equal in length, subtend equal angles at the centre, and are equally inclined to OP!"
      ],
      "traps": [
        "Length of tangent = √(OP² − r²), NEVER √(OP² + r²)!"
      ],
      "viva": [
        {
          "q": "Circle radius 5 cm, point P is 13 cm from centre. Find tangent length PA.",
          "a": "√(13² − 5²) = √144 = 12 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 24.",
        "a": "Lengths of Two Tangents from External Point"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Lengths of Two Tangents from External Point'.",
        "a": "This result is useful in solving problems in geometry and mensuration.\n\n160\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Circle radius 5 cm, point P is 13 cm from centre. Find tangent length PA.",
        "a": "√(13² − 5²) = √144 = 12 cm."
      }
    ]
  },
  {
    "id": 25,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Clinometer — Height of a Building",
    "title": "Clinometer — Height of a Building",
    "aim": "Clinometer — Heights & Distances",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 25,
      "title": "Clinometer — Heights & Distances",
      "unit": 3
    },
    "theory": [
      "Using the knowledge of trigonometric ratios, we have : H – tan θ= h d , where H is the height of the building. i.e., H = h + dtanθ"
    ],
    "formulas": [
      {
        "label": "Trig Ratios",
        "expr": "tan 30° = 1/√3  |  tan 45° = 1  |  tan 60° = √3"
      }
    ],
    "materials": [
      {
        "id": "mm10_25_0",
        "label": "a measuring tape 50 m long",
        "kind": "apparatus"
      },
      {
        "id": "mm10_25_1",
        "label": "table or stool",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_25_0",
        "text": "Prepare a measuring tape 50 m long",
        "requires": "mm10_25_0"
      },
      {
        "id": "mc10_25_1",
        "text": "Prepare table or stool",
        "requires": "mm10_25_1"
      }
    ],
    "procedure": [
      "Draw a circle of radius say r units on a thick sheet of paper, cut it out and paste it on the cardboard.",
      "Cut the coloured threads of different sizes in pairs.",
      "Fill up the circle by pasting one set of coloured threads of different sizes in concentric pattern so that there is no gap left in between the threads",
      "Arrange the other set of coloured threads starting from smallest to the largest in the pattern shown in . Last thread will be of same colour and same length as that of the outermost thread of the circle"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 25",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "1. A clinometer can be used in measuring an angle of elevation and an angle of\ndepression.\n2. It can be used in measuring the heights of distant (inaccessible) objects,\nwhere it is difficult to measure the height directly.\n\n162\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "1. A clinometer can be used in measuring an angle of elevation and an angle of\ndepression.\n2. It can be used in measuring the heights of distant (inaccessible) objects,\nwhere it is difficult to measure the height directly.\n\n162\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Angle of elevation vs depression",
        "Standard tan values (30°, 45°, 60°)"
      ],
      "extraFormulas": [
        {
          "label": "Trig Ratios",
          "expr": "tan 30° = 1/√3  |  tan 45° = 1  |  tan 60° = √3"
        }
      ],
      "deepNotes": [
        "Remember to ADD your eye/clinometer height h_eye to d·tan θ to get the TRUE total height of the building! Angle of depression from top = angle of elevation from bottom (alternate interior angles)."
      ],
      "traps": [
        "Forgetting to add observer's eye height is the #1 exam deduction in clinometer problems."
      ],
      "viva": [
        {
          "q": "Standing 20 m from a tower, elevation is 45° (eye height 1.5 m). Find tower height.",
          "a": "20 × tan 45° + 1.5 = 21.5 m."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 25.",
        "a": "Clinometer — Heights & Distances"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Clinometer — Heights & Distances'.",
        "a": "1. A clinometer can be used in measuring an angle of elevation and an angle of\ndepression.\n2. It can be used in measuring the heights of distant (inaccessible) objects,\nwhere it is difficult to measure the height directly.\n\n162\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Standing 20 m from a tower, elevation is 45° (eye height 1.5 m). Find tower height.",
        "a": "20 × tan 45° + 1.5 = 21.5 m."
      }
    ]
  },
  {
    "id": 26,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Area of a Circle (Sector Cut-Out)",
    "title": "Area of a Circle (Sector Cut-Out)",
    "aim": "Maths Activity 26",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 26,
      "title": "Maths Activity 26",
      "unit": 3
    },
    "theory": [
      "Number and size of threads pasted on the circle and number and size of thread pasted in the form of triangle are the same.",
      "Therefore, area covered by threads on the circle and area of triangular shaped figure formed by threads is the same.",
      "Area of triangle 1 2 = Base × Height",
      "Base of triangle is equal to the circumference of the circle (2πr) and height of the triangle is equal to radius of circle, i.e., r.",
      "Area of the circle = Area of triangle 2 1 2π π 2 r r r = × × ="
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 26"
      }
    ],
    "materials": [
      {
        "id": "mm10_26_0",
        "label": "To obtain formula for area of a circle experimentally. Threads of different colours",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_1",
        "label": "scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_2",
        "label": "cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_3",
        "label": "thick sheet of paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_4",
        "label": "adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_5",
        "label": "ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_26_0",
        "text": "Prepare To obtain formula for area of a circle experimentally. Threads of different colours",
        "requires": "mm10_26_0"
      },
      {
        "id": "mc10_26_1",
        "text": "Prepare scissors",
        "requires": "mm10_26_1"
      },
      {
        "id": "mc10_26_2",
        "text": "Prepare cardboard",
        "requires": "mm10_26_2"
      },
      {
        "id": "mc10_26_3",
        "text": "Prepare thick sheet of paper",
        "requires": "mm10_26_3"
      },
      {
        "id": "mc10_26_4",
        "text": "Prepare adhesive",
        "requires": "mm10_26_4"
      },
      {
        "id": "mc10_26_5",
        "text": "Prepare ruler",
        "requires": "mm10_26_5"
      }
    ],
    "procedure": [
      "Take an acrylic sheet of a convenient size and cut out a circle of suitable radius from it .",
      "Cut out a sector of, say 120º angle, from the circle .",
      "Make a cone from this sector by joining the two ends along the radii of the sector"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 26",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This result can be used in finding areas of\nflower beds of circular and semi-circular\nshapes and also for making circular designs and\nin estimating the number of circular tiles\nrequired to cover a floor."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Thinner the thread more is the\naccuracy. is not drawn to\nscale.\n\n164\nLaboratory Manual"
    ],
    "applications": [
      "This result can be used in finding areas of\nflower beds of circular and semi-circular\nshapes and also for making circular designs and\nin estimating the number of circular tiles\nrequired to cover a floor."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 26"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 26?",
          "a": "Maths Activity 26"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 26.",
        "a": "Maths Activity 26"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 26'.",
        "a": "This result can be used in finding areas of\nflower beds of circular and semi-circular\nshapes and also for making circular designs and\nin estimating the number of circular tiles\nrequired to cover a floor."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 26?",
        "a": "Maths Activity 26"
      }
    ]
  },
  {
    "id": 27,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Form a Frustum of a Cone",
    "title": "Form a Frustum of a Cone",
    "aim": "Maths Activity 27",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 27,
      "title": "Maths Activity 27",
      "unit": 3
    },
    "theory": [
      "The solid shown in is called the frustum of a cone. Its base and top are two circles of different radii. The height of this frustum is the length of the line segment joining the centres of circles at the top and bottom. Slant height of the frustum is the difference of the slant height of the original cone and the slant height of the cut off cone."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 27"
      }
    ],
    "materials": [
      {
        "id": "mm10_27_0",
        "label": "To form a frustum of a cone. Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_1",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_2",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_3",
        "label": "acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_4",
        "label": "cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_27_0",
        "text": "Prepare To form a frustum of a cone. Geometry box",
        "requires": "mm10_27_0"
      },
      {
        "id": "mc10_27_1",
        "text": "Prepare sketch pens",
        "requires": "mm10_27_1"
      },
      {
        "id": "mc10_27_2",
        "text": "Prepare cellotape",
        "requires": "mm10_27_2"
      },
      {
        "id": "mc10_27_3",
        "text": "Prepare acrylic sheet",
        "requires": "mm10_27_3"
      },
      {
        "id": "mc10_27_4",
        "text": "Prepare cutter",
        "requires": "mm10_27_4"
      }
    ],
    "procedure": [
      "Make a frustum of a cone by cutting a smaller cone from a bigger cone using an acrylic sheet as explained in Activity 27 [see and ].",
      "Name the radii of the bigger cone and smaller cone as r1 and r², respectively, slant heights of the bigger cone and smaller cone as l1 and l² , respectively and heights as h1 and h², respectively."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 27",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "1. This activity may be used to\nexplain the concepts related to a\nfrustum of a cone.\n2. Frustum like shapes are very much\nin use in daily life such as buckets,\ntumblers, lamp shades, etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "An alternative method to form a frustum\nDraw two concentric circles of radii r 1 and\nr2 (r 1 > r2) on a acrylic sheet. Mark a sector\nof the bigger circle and cut out the shaded\nregion . Now fold it and form a\nfrustum of a cone.\n\n166\nLaboratory Manual"
    ],
    "applications": [
      "1. This activity may be used to\nexplain the concepts related to a\nfrustum of a cone.\n2. Frustum like shapes are very much\nin use in daily life such as buckets,\ntumblers, lamp shades, etc."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 27"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 27?",
          "a": "Maths Activity 27"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 27.",
        "a": "Maths Activity 27"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 27'.",
        "a": "1. This activity may be used to\nexplain the concepts related to a\nfrustum of a cone.\n2. Frustum like shapes are very much\nin use in daily life such as buckets,\ntumblers, lamp shades, etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 27?",
        "a": "Maths Activity 27"
      }
    ]
  },
  {
    "id": 28,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Surface Area & Volume of Frustum",
    "title": "Surface Area & Volume of Frustum",
    "aim": "Frustum of a Cone (SA & Volume)",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 28,
      "title": "Frustum of a Cone (SA & Volume)",
      "unit": 3
    },
    "theory": [
      "Surface Area: (i) Curved surface area of the frustum = Curved surface of the bigger cone – Curved surface of the cut off cone = πr1l1 – πr2l2 (ii) Total surface area = πr1l1 – πr2l2 + areas of the top and base = πr1l1 – πr2l2 + πr2 2 + πr1 2 Volume : Volume of the frustum = Volume of the bigger cone – Volume of the cut off cone = 2 2 1 1 2 2 1 1 – 3 3 r h r h π π"
    ],
    "formulas": [
      {
        "label": "Frustum Formulas",
        "expr": "l = √[h² + (R−r)²] | CSA = π(R+r)l | V = (πh/3)(R² + r² + Rr)"
      }
    ],
    "materials": [
      {
        "id": "mm10_28_0",
        "label": "geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_28_1",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_28_2",
        "label": "cellotape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_28_0",
        "text": "Prepare geometry box",
        "requires": "mm10_28_0"
      },
      {
        "id": "mc10_28_1",
        "text": "Prepare sketch pens",
        "requires": "mm10_28_1"
      },
      {
        "id": "mc10_28_2",
        "text": "Prepare cellotape",
        "requires": "mm10_28_2"
      }
    ],
    "procedure": [
      "Collect data on heights of the students of a school and make a frequency distribution table, containing, say, five classes as given below: Height a-b b-c c-d d-e e-f Frequency f 1 f² f 3 f 4 f 5",
      "Form a cumulative frequency table of less than type of the above data as given below :"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 28",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "These results may be used in finding the material required in making containers/\nobjects in the shape of a frustum of a cone and also to find their capacities.\n\n168\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "These results may be used in finding the material required in making containers/\nobjects in the shape of a frustum of a cone and also to find their capacities.\n\n168\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Slant height of frustum",
        "Bucket / tumbler problems"
      ],
      "extraFormulas": [
        {
          "label": "Frustum Formulas",
          "expr": "l = √[h² + (R−r)²] | CSA = π(R+r)l | V = (πh/3)(R² + r² + Rr)"
        }
      ],
      "deepNotes": [
        "A frustum is formed when a small cone is sliced off parallel to the base of a large cone. When r = 0, every frustum formula smoothly collapses back to a regular cone!"
      ],
      "traps": [
        "For an open-top bucket, add ONLY the bottom circle πr² to CSA (don't add the open top πR²!)."
      ],
      "viva": [
        {
          "q": "What does the frustum volume formula give when R = r?",
          "a": "(πh/3)(3r²) = πr²h — a cylinder!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 28.",
        "a": "Frustum of a Cone (SA & Volume)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Frustum of a Cone (SA & Volume)'.",
        "a": "These results may be used in finding the material required in making containers/\nobjects in the shape of a frustum of a cone and also to find their capacities.\n\n168\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What does the frustum volume formula give when R = r?",
        "a": "(πh/3)(3r²) = πr²h — a cylinder!"
      }
    ]
  },
  {
    "id": 29,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Less-Than Ogive Curve",
    "title": "Less-Than Ogive Curve",
    "aim": "Cumulative Frequency Curve (Ogive)",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 29,
      "title": "Cumulative Frequency Curve (Ogive)",
      "unit": 3
    },
    "theory": [
      "The curve is an uprising curve, with cumulative frequencies rising from lower to higher. This is called “less than type ogive”."
    ],
    "formulas": [
      {
        "label": "Ogive Median Rule",
        "expr": "Draw horizontal at y = N/2 → Drop vertical to x-axis = MEDIAN"
      }
    ],
    "materials": [
      {
        "id": "mm10_29_0",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_1",
        "label": "squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_2",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_3",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_4",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_5",
        "label": "glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_29_0",
        "text": "Prepare ruler",
        "requires": "mm10_29_0"
      },
      {
        "id": "mc10_29_1",
        "text": "Prepare squared paper",
        "requires": "mm10_29_1"
      },
      {
        "id": "mc10_29_2",
        "text": "Prepare sketch pens",
        "requires": "mm10_29_2"
      },
      {
        "id": "mc10_29_3",
        "text": "Prepare cellotape",
        "requires": "mm10_29_3"
      },
      {
        "id": "mc10_29_4",
        "text": "Prepare cutter",
        "requires": "mm10_29_4"
      },
      {
        "id": "mc10_29_5",
        "text": "Prepare glue",
        "requires": "mm10_29_5"
      }
    ],
    "procedure": [
      "Collect data on heights of students of your school and make a frequency distribution table as given below : Height a-b b-c c-d d-e e-f Frequency f 1 f² f 3 f 4 f 5",
      "Form a cumulative frequency table of more than type from the above data as given below:"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 29",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "This ogive can be used to find median of the data."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "This ogive can be used to find median of the data."
    ],
    "examGuide": {
      "topics": [
        "Less-than vs More-than ogive",
        "Finding Median graphically"
      ],
      "extraFormulas": [
        {
          "label": "Ogive Median Rule",
          "expr": "Draw horizontal at y = N/2 → Drop vertical to x-axis = MEDIAN"
        }
      ],
      "deepNotes": [
        "Where the Less-than Ogive (rising) and More-than Ogive (falling) intersect, the x-coordinate gives the exact MEDIAN, and the y-coordinate equals N/2!"
      ],
      "traps": [
        "Plot Less-than ogive against UPPER class limits, and More-than ogive against LOWER class limits!"
      ],
      "viva": [
        {
          "q": "At what y-value do Less-than and More-than ogives intersect?",
          "a": "At y = N/2 (half of total frequency)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 29.",
        "a": "Cumulative Frequency Curve (Ogive)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Cumulative Frequency Curve (Ogive)'.",
        "a": "This ogive can be used to find median of the data."
      },
      {
        "type": "short",
        "source": "end",
        "q": "At what y-value do Less-than and More-than ogives intersect?",
        "a": "At y = N/2 (half of total frequency)."
      }
    ]
  },
  {
    "id": 30,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "More-Than Ogive Curve",
    "title": "More-Than Ogive Curve",
    "aim": "Maths Activity 30",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 30,
      "title": "Maths Activity 30",
      "unit": 3
    },
    "theory": [
      "The curve in is falling curve with cumulative frequencies falling from higher to lower frequencies. This is called a cumulative frequency curve or an ogive of “more than type”."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 30"
      }
    ],
    "materials": [
      {
        "id": "mm10_30_0",
        "label": "ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_1",
        "label": "squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_2",
        "label": "sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_3",
        "label": "cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_4",
        "label": "cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_5",
        "label": "adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_30_0",
        "text": "Prepare ruler",
        "requires": "mm10_30_0"
      },
      {
        "id": "mc10_30_1",
        "text": "Prepare squared paper",
        "requires": "mm10_30_1"
      },
      {
        "id": "mc10_30_2",
        "text": "Prepare sketch pens",
        "requires": "mm10_30_2"
      },
      {
        "id": "mc10_30_3",
        "text": "Prepare cellotape",
        "requires": "mm10_30_3"
      },
      {
        "id": "mc10_30_4",
        "text": "Prepare cutter",
        "requires": "mm10_30_4"
      },
      {
        "id": "mc10_30_5",
        "text": "Prepare adhesive",
        "requires": "mm10_30_5"
      }
    ],
    "procedure": [
      "Divide the students of the class into ten groups I, II, III, IV, V, VI, VII, VIII, IX and X of suitable size.",
      "Each group will throw a die 50 times and will observe the occurrence of each 1, 2, 3, 4, 5 and 6.",
      "Count the total number of times (frequency) 1 comes up in each group and denote it by a1, a², a3 ,...., a10, respectively.",
      "Calculate the experimental probability of 1 appearing in each group as 3 10 1 2 , , , ......, 50 50 50 50 a a a a",
      "Calculate the experimental probability of 1 based on the data of 1st group, 1st two groups, ....., all ten groups as 1 2 3 1 2 10 1 1 2 ... , , , ..., 50 100 150 500 a a a a a a a a a + + + + + + , respectively.",
      "Similarly, calculate the expermental probability of 2 based on the data of 1st group, 1st two groups, ......., all the ten groups as 1 50 b , 1 2 100 + b b , 1 2 3 150 + + b b b , ..., 1 2 10 ... 500 + + + b b b , respectively.",
      "Proceed in the same way for getting experimental probabilities for 3, 4, 5 and 6."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 30",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "On the same squared paper, if for a given frequency distribution, “less than type\nogive” and “more than type ogive” are drawn, then the x-coordinate of the point\nof intersection of these ogives will give the “median” of the data.\n\n174\nLaboratory Manual"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "On the same squared paper, if for a given frequency distribution, “less than type\nogive” and “more than type ogive” are drawn, then the x-coordinate of the point\nof intersection of these ogives will give the “median” of the data.\n\n174\nLaboratory Manual"
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 30"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 30?",
          "a": "Maths Activity 30"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 30.",
        "a": "Maths Activity 30"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 30'.",
        "a": "On the same squared paper, if for a given frequency distribution, “less than type\nogive” and “more than type ogive” are drawn, then the x-coordinate of the point\nof intersection of these ogives will give the “median” of the data.\n\n174\nLaboratory Manual"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 30?",
        "a": "Maths Activity 30"
      }
    ]
  },
  {
    "id": 31,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Experimental Probability (Cards/Coins)",
    "title": "Experimental Probability (Cards/Coins)",
    "aim": "Maths Activity 31",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 31,
      "title": "Maths Activity 31",
      "unit": 3
    },
    "theory": [
      "The probabilities 1 2 3 1 2 10 1 1 2 ........ , , , ......, 50 100 150 500 a a a a a a a a a + + + + + + are coming closer to 1 6 and the last probability 1 2 10 ........ 500 a a a + + + is closest to 1 6 . Same will be the case for 1 1 2 , 50 100 b b b + , 1 2 3 , 150 b b b + + 1 2 10 ...... ...., 500 b b b + + + and so on.",
      "The theoretical probability P(E) of an event E (say 1) = P(1) Number of outcomes favourable to E 1 Number of all possible outcomes of the experiment 6 = = Similarly, P (2) = P (3) = P (4) = P (5) = P (6) = 1 6 . From Steps (1) and (2), it can be seen that the experimental probability of each number 1, 2, 3, 4, 5 and 6 is very close to the theoretical probability 1 6 . Group No. Number of times a die is thrown in a group Total number of times a number comes up 1 2 3 4 5 I 50 a1 = b1 = c1 = d1 = e1 = f1 = II 50 a² = b²= ---- --- ---- ---- III 50 ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- X 50 ---- ---- ---- --- ---- ---- Total = 500 ---- ---- ---- --- ---- ---- 6 176 Laboratory Manual",
      "The probabilities 1 100 a , 1 2 200 a a + , 1 2 3 300 a a a + + , ..., 1 2 10 ....... 1000 a a a + + + are coming closer and closer to 1 2 ."
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 31"
      }
    ],
    "materials": [
      {
        "id": "mm10_31_0",
        "label": "To determine experimental probability of 1",
        "kind": "apparatus"
      },
      {
        "id": "mm10_31_1",
        "label": "pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_31_2",
        "label": "sheets of white paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_31_0",
        "text": "Prepare To determine experimental probability of 1",
        "requires": "mm10_31_0"
      },
      {
        "id": "mc10_31_1",
        "text": "Prepare pen",
        "requires": "mm10_31_1"
      },
      {
        "id": "mc10_31_2",
        "text": "Prepare sheets of white paper",
        "requires": "mm10_31_2"
      }
    ],
    "procedure": [
      "Divide the students of the class in 10 groups I, II, III, ..., X.",
      "Each group will toss a coin 100 times and will observe the occurrence of a head.",
      "Count the total number of times (frequency) a head comes up in each group and denote these by a1, a², ..., a10, respectively.",
      "Calculate the experimental probability of a head in each group as 10 1 2 , ,..., 100 100 100 a a a",
      "Calculate the experimental probabilities of a head based on the data of 1st group, 1st two groups, ..., all ten groups as 1 100 a , 1 2 200 a a + , 1 2 3 300 a a a + + , ... , 1 2 10 ... 1000 a a a + + + , respectively."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 31",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Probability is used extensively in the fields like physical sciences, commerce,\nbiological sciences, medical sciences, weather forecasting, etc.\n∑\n∑\n∑\n∑\n∑\n∑\n∑\n∑\n∑"
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Have students try at least two different dimension sets to confirm the result holds universally."
    ],
    "applications": [
      "Probability is used extensively in the fields like physical sciences, commerce,\nbiological sciences, medical sciences, weather forecasting, etc.\n∑\n∑\n∑\n∑\n∑\n∑\n∑\n∑\n∑"
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 31"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 31?",
          "a": "Maths Activity 31"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 31.",
        "a": "Maths Activity 31"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 31'.",
        "a": "Probability is used extensively in the fields like physical sciences, commerce,\nbiological sciences, medical sciences, weather forecasting, etc.\n∑\n∑\n∑\n∑\n∑\n∑\n∑\n∑\n∑"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 31?",
        "a": "Maths Activity 31"
      }
    ]
  },
  {
    "id": 32,
    "unit": 3,
    "unitName": "Circles, Mensuration & Stats",
    "subject": "Trig, Mensuration & Stats",
    "book": "10m3",
    "shortTitle": "Experimental Probability (Two Dice)",
    "title": "Experimental Probability (Two Dice)",
    "aim": "Maths Activity 32",
    "simType": "math_lab",
    "simConfig": {
      "cls": 10,
      "actId": 32,
      "title": "Maths Activity 32",
      "unit": 3
    },
    "theory": [
      "Maths Activity 32"
    ],
    "formulas": [
      {
        "label": "Core Relation",
        "expr": "Class 10 NCERT Activity 32"
      }
    ],
    "materials": [
      {
        "id": "mm10_32_0",
        "label": "pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_32_1",
        "label": "sheets of white paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_32_0",
        "text": "Prepare pen",
        "requires": "mm10_32_0"
      },
      {
        "id": "mc10_32_1",
        "text": "Prepare sheets of white paper",
        "requires": "mm10_32_1"
      }
    ],
    "procedure": [
      "Maths Activity 32"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured construction / visual verification for Activity 32",
      "numeric": [],
      "calculations": [],
      "qualitative": [
        {
          "id": "obs_ok",
          "label": "Activity result verified geometrically / graphically?",
          "options": [
            "Yes — verified with measurements",
            "Need to re-check construction"
          ],
          "answer": "Yes — verified with measurements"
        }
      ]
    },
    "results": [
      "Probability is used extensively in the fields like physical sciences, commerce,\nbiological sciences, medical sciences, weather forecasting, etc."
    ],
    "precautions": [
      "Use a sharp pencil, straight ruler, and accurately zeroed protractor/compass.",
      "Paste cut-outs cleanly without overlapping edges so area/angle proofs stay exact."
    ],
    "sourcesOfError": [
      "Slight thickness of scissors cut or compass slippage can introduce 1–2% measurement error."
    ],
    "teacherNotes": [
      "Similar activity can be performed\nfor the occurrence of a tail."
    ],
    "applications": [
      "Probability is used extensively in the fields like physical sciences, commerce,\nbiological sciences, medical sciences, weather forecasting, etc."
    ],
    "examGuide": {
      "topics": [
        "Circles, Mensuration & Stats",
        "Geometric / algebraic reasoning",
        "Visual proof technique"
      ],
      "extraFormulas": [
        {
          "label": "Core Relation",
          "expr": "Class 10 NCERT Activity 32"
        }
      ],
      "deepNotes": [
        "Focus on WHY the construction works — every NCERT Maths lab activity replaces memorising a formula with a concrete visual area, angle, ratio, or graph proof.",
        "Exam tip: Questions often swap one dimension (doubling radius, changing ratio order, or flipping sign) — always re-derive from the visual model rather than guessing!"
      ],
      "traps": [
        "Keep all angle/length measurements exact during construction so cumulative drawing error stays small.",
        "Always check units (cm vs m, degrees vs radians) before plugging into formulas."
      ],
      "viva": [
        {
          "q": "What principle or theorem is verified in Activity 32?",
          "a": "Maths Activity 32"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 32.",
        "a": "Maths Activity 32"
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain the real-life or chapter application of 'Maths Activity 32'.",
        "a": "Probability is used extensively in the fields like physical sciences, commerce,\nbiological sciences, medical sciences, weather forecasting, etc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What principle or theorem is verified in Activity 32?",
        "a": "Maths Activity 32"
      }
    ]
  }
];
