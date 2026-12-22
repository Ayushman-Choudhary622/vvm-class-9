window.MATH_9 = [
  {
    "id": 1,
    "unit": 1,
    "unitName": "Numbers & Algebra",
    "subject": "Algebra",
    "book": "9m1",
    "shortTitle": "Square Root Spiral (√2, √3, √4...)",
    "title": "Square Root Spiral (√2, √3, √4...)",
    "aim": "To construct a square-root spiral representing √(2), √(3), √(4), √(5), √(6),... geometrically.",
    "simType": "math_lab",
    "simConfig": {
      "cls": 9,
      "actId": 1,
      "title": "Square Root Spiral (Theodorus Spiral)",
      "unit": 1,
      "mathMode": "spiral"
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
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_1",
        "label": "Drawing pins",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_2",
        "label": "Nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_3",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_4",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_5",
        "label": "Marker",
        "kind": "apparatus"
      },
      {
        "id": "mm9_1_6",
        "label": "A piece of plywood",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_1_0",
        "text": "Prepare Adhesive",
        "requires": "mm9_1_0"
      },
      {
        "id": "mc9_1_1",
        "text": "Prepare Drawing pins",
        "requires": "mm9_1_1"
      },
      {
        "id": "mc9_1_2",
        "text": "Prepare Nails",
        "requires": "mm9_1_2"
      },
      {
        "id": "mc9_1_3",
        "text": "Prepare Geometry box",
        "requires": "mm9_1_3"
      },
      {
        "id": "mc9_1_4",
        "text": "Prepare Sketch pens",
        "requires": "mm9_1_4"
      },
      {
        "id": "mc9_1_5",
        "text": "Prepare Marker",
        "requires": "mm9_1_5"
      }
    ],
    "procedure": [
      "Make a straight slit on the top of one of the wooden strips. Fix another wooden strip on the slit perpendicular to the former strip with a screw at the bottom so that it can move freely along the slit.",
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
          "q": "What is the hypotenuse of the 8th right triangle in the Theodorus spiral?",
          "a": "H₈ = √(8 + 1) = √9 = 3 units (an exact integer!)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 1 (Square Root Spiral (√2, √3, √4...)).",
        "a": "To construct a square root spiral (Theodorus spiral) representing √2, √3, √4, ... using repeated right triangles with perpendicular side = 1 unit."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Square Root Spiral (√2, √3, √4...)'.",
        "a": "Generates irrational lengths geometrically without approximation; used to illustrate Pythagoras theorem sequentially."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the hypotenuse of the 8th right triangle in the Theodorus spiral?",
        "a": "H₈ = √(8 + 1) = √9 = 3 units (an exact integer!)."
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
      "unit": 1,
      "mathMode": "numberline_sqrt"
    },
    "theory": [
      "Take 1 unit on the horizontal scale and fix the perpendicular wooden strip at 1 by the screw at the bottom.",
      "Tie the other end of the thread to unit ‘1’ on the perpendicular strip.",
      "Remove the thread from unit ‘1’ on the perpendicular strip and place it on the horizontal strip to represent 2 on the horizontal strip. Similarly, to represent 3, fix the perpendicular wooden strip at 2 and repeat the process as above. To represent a, a > 1, fix the perpendicular scale at –1 a and proceed as above to get a."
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
        "label": "Thread",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_1",
        "label": "Nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_2",
        "label": "Hammer",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_3",
        "label": "Two photo copies of a scale",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_4",
        "label": "A screw with nut",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_5",
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm9_2_6",
        "label": "Cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_2_0",
        "text": "Prepare Thread",
        "requires": "mm9_2_0"
      },
      {
        "id": "mc9_2_1",
        "text": "Prepare Nails",
        "requires": "mm9_2_1"
      },
      {
        "id": "mc9_2_2",
        "text": "Prepare Hammer",
        "requires": "mm9_2_2"
      },
      {
        "id": "mc9_2_3",
        "text": "Prepare Two photo copies of a scale",
        "requires": "mm9_2_3"
      },
      {
        "id": "mc9_2_4",
        "text": "Prepare A screw with nut",
        "requires": "mm9_2_4"
      },
      {
        "id": "mc9_2_5",
        "text": "Prepare Glue",
        "requires": "mm9_2_5"
      }
    ],
    "procedure": [
      "Make a straight slit on the top of one of the wooden strips. Fix another wooden strip on the slit perpendicular to the former strip with a screw at the bottom so that it can move freely along the slit [see ].",
      "Paste one photocopy of the scale on each of these two strips.",
      "Fix nails at a distance of 1 unit each, starting from 0, on both the strips as shown in the figure.",
      "Tie a thread at the nail at 0 on the horizontal strip."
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
      "The activity may help in representing some\nirrational numbers such as 2, \n3, \n4,\n5, \n6, \n7,.... on the number line."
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
      "The activity may help in representing some\nirrational numbers such as 2, \n3, \n4,\n5, \n6, \n7,.... on the number line."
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
          "q": "How do you represent √29 on the number line in one right triangle?",
          "a": "Split 29 = 5² + 2². Take base = 5 units, perpendicular = 2 units; the hypotenuse √29 is dropped to the number line with compass centered at O(0)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 2 (Represent √n on Number Line).",
        "a": "To locate irrational square roots √n (like √2, √5, √10, √13) on the real number line by splitting n = a² + b² and transferring the hypotenuse via compass arc."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Represent √n on Number Line'.",
        "a": "Establishes that every irrational number corresponds to a unique point on the real number line."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How do you represent √29 on the number line in one right triangle?",
        "a": "Split 29 = 5² + 2². Take base = 5 units, perpendicular = 2 units; the hypotenuse √29 is dropped to the number line with compass centered at O(0)."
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
      "unit": 1,
      "mathMode": "id_apb2"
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
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_1",
        "label": "Cello- tape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_2",
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_3_3",
        "label": "Cutter and ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_3_0",
        "text": "Prepare Cardboard",
        "requires": "mm9_3_0"
      },
      {
        "id": "mc9_3_1",
        "text": "Prepare Cello- tape",
        "requires": "mm9_3_1"
      },
      {
        "id": "mc9_3_2",
        "text": "Prepare Coloured papers",
        "requires": "mm9_3_2"
      },
      {
        "id": "mc9_3_3",
        "text": "Prepare Cutter and ruler",
        "requires": "mm9_3_3"
      }
    ],
    "procedure": [
      "Cut out a square of side length a units from a drawing sheet/cardboard and name it as square ABCD [see ].",
      "Cut out another square of length b units from a drawing sheet/cardboard and name it as square CHGF [see ]."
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
      "The identity may be used for\n1. calculating the square of a number expressed as the sum of two convenient\nnumbers.\n2. simplifications/factorisation of some algebraic expressions."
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
      "The identity may be used for\n1. calculating the square of a number expressed as the sum of two convenient\nnumbers.\n2. simplifications/factorisation of some algebraic expressions."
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
          "q": "Compute 103² using (a + b)².",
          "a": "(100 + 3)² = 100² + 2(100)(3) + 3² = 10000 + 600 + 9 = 10609."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 3 (Identity: (a + b)²).",
        "a": "To verify geometrically that (a + b)² = a² + 2ab + b² by dividing a square of side (a+b) into squares a², b² and two rectangles ab."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: (a + b)²'.",
        "a": "Used for fast mental squaring (e.g., 103² = 10000 + 600 + 9 = 10609), factoring quadratics, and algebraic simplifications."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Compute 103² using (a + b)².",
        "a": "(100 + 3)² = 100² + 2(100)(3) + 3² = 10000 + 600 + 9 = 10609."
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
      "unit": 1,
      "mathMode": "id_amb2"
    },
    "theory": [
      "According to figure 1, 2, 3, and 4, Area of square ABCD = a², Area of square EBHI = b² Area of rectangle GDCJ = ab, Area of rectangle IFJH = ab From, area of square AGFE = AG × GF = (a – b) (a – b) = (a – b)2 Now, area of square AGFE = Area of square ABCD + Area of square EBHI – Area of rectangle IFJH – Area of rectangle GDCJ = a² + b² – ab – ab = a² – 2ab + b² Here, area is in square units."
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
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_1",
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_4_3",
        "label": "Ruler and adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_4_0",
        "text": "Prepare Cardboard",
        "requires": "mm9_4_0"
      },
      {
        "id": "mc9_4_1",
        "text": "Prepare Coloured papers",
        "requires": "mm9_4_1"
      },
      {
        "id": "mc9_4_2",
        "text": "Prepare Scissors",
        "requires": "mm9_4_2"
      },
      {
        "id": "mc9_4_3",
        "text": "Prepare Ruler and adhesive",
        "requires": "mm9_4_3"
      }
    ],
    "procedure": [
      "Cut out a square ABCD of side a units from a drawing sheet/cardboard [see ].",
      "Cut out a square EBHI of side b units (b < a) from a drawing sheet/cardboard [see ].",
      "Cut out a rectangle GDCJ of length a units and breadth b units from a drawing sheet/cardboard [see ].",
      "Cut out a rectangle IFJH of length a units and breadth b units from a drawing sheet/cardboard [see ]."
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
      "The identity may be used for\n1. calculating the square of a number expressed as a difference of two\nconvenient numbers.\n2. simplifying/factorisation of some algebraic expressions."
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
      "The identity may be used for\n1. calculating the square of a number expressed as a difference of two\nconvenient numbers.\n2. simplifying/factorisation of some algebraic expressions."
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
          "q": "Evaluate 98² using (a − b)².",
          "a": "(100 − 2)² = 10000 − 400 + 4 = 9604."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 4 (Identity: (a − b)²).",
        "a": "To verify geometrically that (a − b)² = a² − 2ab + b² by removing two rectangles of area ab and adding back the overlapping square b²."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: (a − b)²'.",
        "a": "Simplifies squaring numbers near a round base (e.g., 98² = (100−2)² = 9604) and completing the square."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Evaluate 98² using (a − b)².",
        "a": "(100 − 2)² = 10000 − 400 + 4 = 9604."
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
      "unit": 1,
      "mathMode": "id_a2mb2"
    },
    "theory": [
      "Area of square ABCD = a² Area of square AEFG = b² In, Area of square ABCD – Area of square AEFG = Area of trapezium EBCF + Area of trapezium GFCD = Area of rectangle EBGD []. = ED × DG Thus, a² – b² = (a+b) (a–b) Here, area is in square units."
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
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_1",
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_3",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_4",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_5_5",
        "label": "Transparent sheet and adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_5_0",
        "text": "Prepare Cardboard",
        "requires": "mm9_5_0"
      },
      {
        "id": "mc9_5_1",
        "text": "Prepare Coloured papers",
        "requires": "mm9_5_1"
      },
      {
        "id": "mc9_5_2",
        "text": "Prepare Scissors",
        "requires": "mm9_5_2"
      },
      {
        "id": "mc9_5_3",
        "text": "Prepare Sketch pen",
        "requires": "mm9_5_3"
      },
      {
        "id": "mc9_5_4",
        "text": "Prepare Ruler",
        "requires": "mm9_5_4"
      },
      {
        "id": "mc9_5_5",
        "text": "Prepare Transparent sheet and adhesive",
        "requires": "mm9_5_5"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a coloured paper on it.",
      "Cut out one square ABCD of side a units from a drawing sheet [see ].",
      "Cut out one square AEFG of side b units (b < a) from another drawing sheet [see ]."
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
          "q": "Evaluate 105 × 95 using a² − b².",
          "a": "(100 + 5)(100 − 5) = 100² − 5² = 10000 − 25 = 9975."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 5 (Identity: a² − b²).",
        "a": "To verify geometrically that a² − b² = (a + b)(a − b) by cutting out square b² from square a² and rearranging into a rectangle of sides (a+b) and (a−b)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: a² − b²'.",
        "a": "Fast mental multiplication of symmetric pairs (e.g., 53 × 47 = 50² − 3² = 2491) and algebraic factorisation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Evaluate 105 × 95 using a² − b².",
        "a": "(100 + 5)(100 − 5) = 100² − 5² = 10000 − 25 = 9975."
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
      "unit": 1,
      "mathMode": "id_abc2"
    },
    "theory": [
      "From the arrangement of squares and rectangles in, a square ABCD is obtained whose side is (a+b+c) units. Area of square ABCD = (a+b+c)2. Therefore, (a+b+c)2 = sum of all the squares and rectangles shown in to. = a² + ab + ac + ab + b² + bc + ac + bc + c² = a² + b² + c² + 2ab + 2bc + 2ca Here, area is in square units."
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
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_6_1",
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_6_2",
        "label": "White paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_6_0",
        "text": "Prepare Adhesive",
        "requires": "mm9_6_0"
      },
      {
        "id": "mc9_6_1",
        "text": "Prepare Coloured papers",
        "requires": "mm9_6_1"
      },
      {
        "id": "mc9_6_2",
        "text": "Prepare White paper",
        "requires": "mm9_6_2"
      }
    ],
    "procedure": [
      "Take a hardboard of a convenient size and paste a white paper on it.",
      "Cut out a square of side a units from a coloured paper [see ].",
      "Cut out a square of side b units from a coloured paper [see ].",
      "Cut out a square of side c units from a coloured paper [see ].",
      "Cut out two rectangles of dimensions a× b, two rectangles of dimensions b × c and two rectangles of dimensions c × a square units from a coloured paper [see ]."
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
          "q": "Expand (2x + y + 3)².",
          "a": "4x² + y² + 9 + 4xy + 6y + 12x."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 6 (Identity: (a + b + c)²).",
        "a": "To verify geometrically that (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca using a 3×3 partitioned square of side (a+b+c)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: (a + b + c)²'.",
        "a": "Used in trinomial expansions, quadratic forms, and vector magnitude computations."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Expand (2x + y + 3)².",
        "a": "4x² + y² + 9 + 4xy + 6y + 12x."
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
      "unit": 1,
      "mathMode": "id_cubic"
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
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_1",
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_2",
        "label": "Saw",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_3",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_4",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_7_5",
        "label": "Cello-tape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_7_0",
        "text": "Prepare Coloured papers",
        "requires": "mm9_7_0"
      },
      {
        "id": "mc9_7_1",
        "text": "Prepare Glazed papers",
        "requires": "mm9_7_1"
      },
      {
        "id": "mc9_7_2",
        "text": "Prepare Saw",
        "requires": "mm9_7_2"
      },
      {
        "id": "mc9_7_3",
        "text": "Prepare Sketch pen",
        "requires": "mm9_7_3"
      },
      {
        "id": "mc9_7_4",
        "text": "Prepare Adhesive",
        "requires": "mm9_7_4"
      },
      {
        "id": "mc9_7_5",
        "text": "Prepare Cello-tape",
        "requires": "mm9_7_5"
      }
    ],
    "procedure": [
      "Make a cube of side a units and one more cube of side b units (b < a), using acrylic sheet and cello-tape/adhesive [see and ].",
      "Similarly, make three cuboids of dimensions a×a×b and three cuboids of dimensions a×b×b [see and ]."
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
      "The identity may be used for\n1. calculating cube of a number expressed as the sum of two convenient\nnumbers\n2. simplification and factorisation of algebraic expressions."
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
      "The identity may be used for\n1. calculating cube of a number expressed as the sum of two convenient\nnumbers\n2. simplification and factorisation of algebraic expressions."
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
          "q": "Evaluate 11³ using (a + b)³.",
          "a": "(10 + 1)³ = 1000 + 1 + 3(100)(1) + 3(10)(1) = 1331."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 7 (Identity: (a + b)³).",
        "a": "To verify that (a + b)³ = a³ + b³ + 3a²b + 3ab² using 3D unit blocks: one cube a³, one cube b³, three slabs a²b, and three bars ab²."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: (a + b)³'.",
        "a": "Used in cubic expansions, mental cubes (11³ = 1331), and volume scaling calculations."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Evaluate 11³ using (a + b)³.",
        "a": "(10 + 1)³ = 1000 + 1 + 3(100)(1) + 3(10)(1) = 1331."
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
      "unit": 1,
      "mathMode": "id_cubic"
    },
    "theory": [
      "Volume of the cube of side (a – b) units in = (a– b)3 Volume of a cuboid in = (a–b) ab Volume of three cuboids in = 3 (a–b) ab Volume of the cube of side b in = b3 Volume of the solid in = (a–b)3 + (a–b) ab + (a–b) ab + (a – b) ab + b3 = (a–b)3 + 3(a–b) ab + b3 (1) Also, the solid obtained in is a cube of side a Therefore, its volume = a3 (2) From (1) and (2), (a–b)3 + 3(a–b) ab + b3 = a3 or (a–b)3 = a3 – b3 – 3ab (a–b). Here, volume is in cubic units."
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
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_1",
        "label": "Saw",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_2",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_8_4",
        "label": "Cello- tape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_8_0",
        "text": "Prepare Coloured papers",
        "requires": "mm9_8_0"
      },
      {
        "id": "mc9_8_1",
        "text": "Prepare Saw",
        "requires": "mm9_8_1"
      },
      {
        "id": "mc9_8_2",
        "text": "Prepare Sketch pens",
        "requires": "mm9_8_2"
      },
      {
        "id": "mc9_8_3",
        "text": "Prepare Adhesive",
        "requires": "mm9_8_3"
      },
      {
        "id": "mc9_8_4",
        "text": "Prepare Cello- tape",
        "requires": "mm9_8_4"
      }
    ],
    "procedure": [
      "Make a cube of side (a – b) units (a > b)using acrylic sheet and cellotape/ adhesive [see ].",
      "Make three cuboids each of dimensions (a–b) × a × b and one cube of side b units using acrylic sheet and cellotape [see and ].",
      "Arrange the cubes and cuboids."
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
          "q": "Evaluate 9³ using (10 − 1)³.",
          "a": "1000 − 1 − 3(100)(1) + 3(10)(1) = 1000 − 1 − 300 + 30 = 729."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 8 (Identity: (a − b)³).",
        "a": "To verify that (a − b)³ = a³ − b³ − 3a²b + 3ab² using 3D subtraction of cube b³ and cuboids from cube a³."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: (a − b)³'.",
        "a": "Used to calculate cubes like 99³ = (100−1)³ = 970299 and simplify cubic polynomials."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Evaluate 9³ using (10 − 1)³.",
        "a": "1000 − 1 − 3(100)(1) + 3(10)(1) = 1000 − 1 − 300 + 30 = 729."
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
      "unit": 1,
      "mathMode": "id_cubic"
    },
    "theory": [
      "Volume of cube in = a3 Volume of cube in = b3 Volume of cuboid in = a2b Volume of cuboid in = ab2 Volume of solid in = a3+b3 + a2b + ab2 = (a+b) (a² + b²) Removing cuboids of volumes a2b and ab2, i.e., ab (a + b) from solid obtained in, we get the solid in. Volume of solid in = a3 + b3. Therefore, a3 + b3 = (a+b) (a² + b²) – ab (a + b) = (a+b) (a² + b² – ab) Here, volumes are in cubic units."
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
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_1",
        "label": "Saw",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_2",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_3",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_4",
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_5",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_9_6",
        "label": "Etc",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_9_0",
        "text": "Prepare Glazed papers",
        "requires": "mm9_9_0"
      },
      {
        "id": "mc9_9_1",
        "text": "Prepare Saw",
        "requires": "mm9_9_1"
      },
      {
        "id": "mc9_9_2",
        "text": "Prepare Adhesive",
        "requires": "mm9_9_2"
      },
      {
        "id": "mc9_9_3",
        "text": "Prepare Cellotape",
        "requires": "mm9_9_3"
      },
      {
        "id": "mc9_9_4",
        "text": "Prepare Coloured papers",
        "requires": "mm9_9_4"
      },
      {
        "id": "mc9_9_5",
        "text": "Prepare Sketch pen",
        "requires": "mm9_9_5"
      }
    ],
    "procedure": [
      "Make a cube of side a units and another cube of side b units as shown by using acrylic sheet and cellotape/adhesive.",
      "Make a cuboid of dimensions a × a × b [see ].",
      "Make a cuboid of dimensions a × b × b [see ].",
      "Arrange these cubes and cuboids."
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
          "q": "Factorise 8x³ + 27.",
          "a": "(2x)³ + 3³ = (2x + 3)(4x² − 6x + 9)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 9 (Identity: a³ + b³).",
        "a": "To verify the factorisation identity a³ + b³ = (a + b)(a² − ab + b²) by rearranging two cubes into cuboids."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: a³ + b³'.",
        "a": "Used in factoring cubic polynomials and simplifying rational algebraic expressions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Factorise 8x³ + 27.",
        "a": "(2x)³ + 3³ = (2x + 3)(4x² − 6x + 9)."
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
      "unit": 1,
      "mathMode": "id_cubic"
    },
    "theory": [
      "Volume of cuboid in = (a–b) × a × a cubic units. Volume of cuboid in = (a–b) × a × b cubic units. Volume of cuboid in = (a–b) × b × b cubic units. Volume of cube in = b3 cubic units. Volume of solid in = a3 cubic units. Removing a cube of size b3 cubic units from the solid in, we obtain a solid Volume of solid in = (a–b) a² + (a–b) ab + (a–b) b² = (a–b) (a² + ab + b²) Therefore, a3 – b3 = (a – b)(a² + ab + b²)"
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
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_1",
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_4",
        "label": "Cello- tape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_5",
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_10_6",
        "label": "Cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_10_0",
        "text": "Prepare Sketch pen",
        "requires": "mm9_10_0"
      },
      {
        "id": "mc9_10_1",
        "text": "Prepare Glazed papers",
        "requires": "mm9_10_1"
      },
      {
        "id": "mc9_10_2",
        "text": "Prepare Scissors",
        "requires": "mm9_10_2"
      },
      {
        "id": "mc9_10_3",
        "text": "Prepare Adhesive",
        "requires": "mm9_10_3"
      },
      {
        "id": "mc9_10_4",
        "text": "Prepare Cello- tape",
        "requires": "mm9_10_4"
      },
      {
        "id": "mc9_10_5",
        "text": "Prepare Coloured papers",
        "requires": "mm9_10_5"
      }
    ],
    "procedure": [
      "Make a cuboid of dimensions (a–b) × a × a (b < a), using acrylic sheet and cellotape/adhesive.",
      "Make another cuboid of dimensions (a–b) × a × b, using acrylic sheet and cellotape/adhesive.",
      "Make one more cuboid of dimensions (a–b) × b × b.",
      "Make a cube of dimensions b × b × b using acrylic sheet."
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
          "q": "Factorise x³ − 64.",
          "a": "x³ − 4³ = (x − 4)(x² + 4x + 16)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 10 (Identity: a³ − b³).",
        "a": "To verify the factorisation identity a³ − b³ = (a − b)(a² + ab + b²) by slicing cube b³ out of cube a³ into three cuboids of common thickness (a − b)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identity: a³ − b³'.",
        "a": "Used in factoring differences of cubes and simplifying algebraic fractions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Factorise x³ − 64.",
        "a": "x³ − 4³ = (x − 4)(x² + 4x + 16)."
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
      "unit": 2,
      "mathMode": "coords"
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
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_11_1",
        "label": "Graph paper with various given points",
        "kind": "apparatus"
      },
      {
        "id": "mm9_11_2",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_11_3",
        "label": "Pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_11_0",
        "text": "Prepare White paper",
        "requires": "mm9_11_0"
      },
      {
        "id": "mc9_11_1",
        "text": "Prepare Graph paper with various given points",
        "requires": "mm9_11_1"
      },
      {
        "id": "mc9_11_2",
        "text": "Prepare Geometry box",
        "requires": "mm9_11_2"
      },
      {
        "id": "mc9_11_3",
        "text": "Prepare Pen/pencil",
        "requires": "mm9_11_3"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Paste the given graph paper alongwith various points drawn on it [see ].",
      "Look at the graph paper and the points whose abcissae and ordinates are to be found."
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
      "This activity is helpful in locating the position\nof a particular city/place or country on map.\nPRECAUTION\nThe students should be careful\nwhile reading the coordinates,\notherwise the location of the\nobject will differ."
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
      "This activity is helpful in locating the position\nof a particular city/place or country on map.\nPRECAUTION\nThe students should be careful\nwhile reading the coordinates,\notherwise the location of the\nobject will differ."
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
          "q": "Which quadrant contains the point (−4, 3)? What is its distance from the y-axis?",
          "a": "Quadrant II (x < 0, y > 0); distance from the y-axis is |x| = 4 units."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 11 (Abscissa & Ordinate (Coordinates)).",
        "a": "To identify the abscissa (x-coordinate, distance from y-axis) and ordinate (y-coordinate, distance from x-axis) of points on the Cartesian plane."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Abscissa & Ordinate (Coordinates)'.",
        "a": "Forms the foundation of GPS navigation, computer graphics, CAD design, and graphing equations."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which quadrant contains the point (−4, 3)? What is its distance from the y-axis?",
        "a": "Quadrant II (x < 0, y > 0); distance from the y-axis is |x| = 4 units."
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
      "unit": 2,
      "mathMode": "coords_pic"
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
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_1",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_2",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_3",
        "label": "Graph paper/squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_4",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_12_5",
        "label": "Pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_12_0",
        "text": "Prepare White paper",
        "requires": "mm9_12_0"
      },
      {
        "id": "mc9_12_1",
        "text": "Prepare Cutter",
        "requires": "mm9_12_1"
      },
      {
        "id": "mc9_12_2",
        "text": "Prepare Adhesive",
        "requires": "mm9_12_2"
      },
      {
        "id": "mc9_12_3",
        "text": "Prepare Graph paper/squared paper",
        "requires": "mm9_12_3"
      },
      {
        "id": "mc9_12_4",
        "text": "Prepare Geometry box",
        "requires": "mm9_12_4"
      },
      {
        "id": "mc9_12_5",
        "text": "Prepare Pencil",
        "requires": "mm9_12_5"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Take a graph paper and paste it on the white paper.",
      "Draw two rectangular axes X′OX and Y′OY.",
      "Plot the points A, B, C,... with given coordinates (a, b), (c, d), (e, f),..., respectively.",
      "Join the points in a given order say A→B→C→D→.....→A [see ]."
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
      "This activity is useful in understanding the plotting of points in a cartesian plane\nwhich in turn may be useful in preparing the road maps, seating plan in the\nclassroom, etc."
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
      "This activity is useful in understanding the plotting of points in a cartesian plane\nwhich in turn may be useful in preparing the road maps, seating plan in the\nclassroom, etc."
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
          "q": "What are the coordinates of the origin, and where does (0, −5) lie?",
          "a": "Origin is (0, 0); (0, −5) lies on the negative y-axis (not in any quadrant)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 12 (Hidden Picture by Plotting Points).",
        "a": "To plot ordered pairs (x, y) accurately across all four quadrants and join them sequentially to reveal a hidden geometric picture."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Hidden Picture by Plotting Points'.",
        "a": "Builds fluency in reading maps, radar screens, pixel coordinates, and plotting experimental curves."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are the coordinates of the origin, and where does (0, −5) lie?",
        "a": "Origin is (0, 0); (0, −5) lies on the negative y-axis (not in any quadrant)."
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
      "unit": 2,
      "mathMode": "voa"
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
        "label": "A full protractor",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_1",
        "label": "A nail",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_2",
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_3",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_13_4",
        "label": "Etc",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_13_0",
        "text": "Prepare A full protractor",
        "requires": "mm9_13_0"
      },
      {
        "id": "mc9_13_1",
        "text": "Prepare A nail",
        "requires": "mm9_13_1"
      },
      {
        "id": "mc9_13_2",
        "text": "Prepare Cardboard",
        "requires": "mm9_13_2"
      },
      {
        "id": "mc9_13_3",
        "text": "Prepare White paper",
        "requires": "mm9_13_3"
      },
      {
        "id": "mc9_13_4",
        "text": "Prepare Etc",
        "requires": "mm9_13_4"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Paste a full protractor (0° to 360º) on the cardboard,.",
      "Mark the centre of the protractor as O.",
      "Make a hole in the middle of each transparent strip containing two intersecting lines.",
      "Now fix both the strips at O by putting a nail."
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
      "These properties are used in solving many geometrical problems."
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
      "These properties are used in solving many geometrical problems."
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
          "q": "If two lines intersect and one angle is 65°, find the other three angles.",
          "a": "Vertically opposite angle = 65°; the adjacent linear-pair angles are 180° − 65° = 115° each."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 13 (Vertically Opposite Angles).",
        "a": "To verify that when two lines intersect, the vertically opposite angles formed are always equal (∠1 = ∠3 and ∠2 = ∠4)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Vertically Opposite Angles'.",
        "a": "Used in structural trusses, scissor mechanisms, optical reflections, and geometry angle-chasing proofs."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If two lines intersect and one angle is 65°, find the other three angles.",
        "a": "Vertically opposite angle = 65°; the adjacent linear-pair angles are 180° − 65° = 115° each."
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
      "unit": 2,
      "mathMode": "parallel_trans"
    },
    "theory": [
      "Superpose DABC on DDEF and see whether one triangle covers the other triangle or not by suitable arrangement. See that ∆ABC covers ∆DEF completely only under the correspondence A↔D, B↔E, C→F. So, ∆ABC ≅ ∆DEF, if AB = DE, BC = EF and AC = DF. This is SSS criterion for congruency.",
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
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_1",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_2",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_3",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_4",
        "label": "Pencil/sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_14_5",
        "label": "Coloured glazed papers",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_14_0",
        "text": "Prepare Scissors",
        "requires": "mm9_14_0"
      },
      {
        "id": "mc9_14_1",
        "text": "Prepare Cutter",
        "requires": "mm9_14_1"
      },
      {
        "id": "mc9_14_2",
        "text": "Prepare White paper",
        "requires": "mm9_14_2"
      },
      {
        "id": "mc9_14_3",
        "text": "Prepare Geometry box",
        "requires": "mm9_14_3"
      },
      {
        "id": "mc9_14_4",
        "text": "Prepare Pencil/sketch pens",
        "requires": "mm9_14_4"
      },
      {
        "id": "mc9_14_5",
        "text": "Prepare Coloured glazed papers",
        "requires": "mm9_14_5"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Make a pair of triangles ABC and DEF in which AB = DE, BC = EF, AC = DF on a glazed paper and cut them out [see ].",
      "Make a pair of triangles GHI, JKL in which GH = JK, GI = JL, ∠G = ∠J on a glazed paper and cut them out [see ]."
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
      "These criteria are useful in solving a number of problems in geometry.\nThese criteria are also useful in solving some practical problems such as finding\nwidth of a river without crossing it."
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
      "These criteria are useful in solving a number of problems in geometry.\nThese criteria are also useful in solving some practical problems such as finding\nwidth of a river without crossing it."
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
          "q": "If a transversal makes an interior angle of 72° with one parallel line, find its co-interior angle.",
          "a": "Co-interior angles are supplementary: 180° − 72° = 108°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 14 (Parallel Lines & Transversal Angles).",
        "a": "To verify that when a transversal intersects two parallel lines, corresponding angles are equal, alternate interior angles are equal, and co-interior angles sum to 180°."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Parallel Lines & Transversal Angles'.",
        "a": "Essential in railway tracks, architecture, bridge engineering, and parallel-ray proofs in optics."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a transversal makes an interior angle of 72° with one parallel line, find its co-interior angle.",
        "a": "Co-interior angles are supplementary: 180° − 72° = 108°."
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
      "unit": 2,
      "mathMode": "tri_sum"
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
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_1",
        "label": "Sketch pens/pencils",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_2",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_3",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_4",
        "label": "Tracing paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_5",
        "label": "Drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_15_6",
        "label": "Geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_15_0",
        "text": "Prepare Glazed papers",
        "requires": "mm9_15_0"
      },
      {
        "id": "mc9_15_1",
        "text": "Prepare Sketch pens/pencils",
        "requires": "mm9_15_1"
      },
      {
        "id": "mc9_15_2",
        "text": "Prepare Adhesive",
        "requires": "mm9_15_2"
      },
      {
        "id": "mc9_15_3",
        "text": "Prepare Cutter",
        "requires": "mm9_15_3"
      },
      {
        "id": "mc9_15_4",
        "text": "Prepare Tracing paper",
        "requires": "mm9_15_4"
      },
      {
        "id": "mc9_15_5",
        "text": "Prepare Drawing sheet",
        "requires": "mm9_15_5"
      }
    ],
    "procedure": [
      "Take a hardboard sheet of a convenient size and paste a white paper on it.",
      "Cut out a triangle from a drawing sheet, and paste it on the hardboard and name it as ∆ABC.",
      "Mark its three angles as shown in",
      "Cut out the angles respectively equal to ∠A, ∠B and ∠C from a drawing sheet using tracing paper [see ]."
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
      "This result may be used in a number of geometrical problems such as to find the\nsum of the angles of a quadrilateral, pentagon, etc."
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
      "This result may be used in a number of geometrical problems such as to find the\nsum of the angles of a quadrilateral, pentagon, etc."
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
          "a": "(n − 2) × 180° = (6 − 2) × 180° = 720°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 15 (Angle Sum of a Triangle (180°)).",
        "a": "To verify that the sum of the three interior angles of any triangle is always 180° (by aligning torn corners onto a straight line)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Angle Sum of a Triangle (180°)'.",
        "a": "Used in surveying, navigation triangulation, structural engineering, and finding missing angles in polygons."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the sum of interior angles of a hexagon (n = 6).",
        "a": "(n − 2) × 180° = (6 − 2) × 180° = 720°."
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
      "unit": 2,
      "mathMode": "ext_angle"
    },
    "theory": [
      "∠ACD is an exterior angle. ∠A and ∠B are its two interior opposite angles. ∠A and ∠B in are adjacent angles. From the, ∠ACD = ∠A + ∠B."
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
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_1",
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_2",
        "label": "Sketch pens/pencils",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_3",
        "label": "Drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_4",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_5",
        "label": "Tracing paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_16_6",
        "label": "Cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_16_0",
        "text": "Prepare Adhesive",
        "requires": "mm9_16_0"
      },
      {
        "id": "mc9_16_1",
        "text": "Prepare Glazed papers",
        "requires": "mm9_16_1"
      },
      {
        "id": "mc9_16_2",
        "text": "Prepare Sketch pens/pencils",
        "requires": "mm9_16_2"
      },
      {
        "id": "mc9_16_3",
        "text": "Prepare Drawing sheet",
        "requires": "mm9_16_3"
      },
      {
        "id": "mc9_16_4",
        "text": "Prepare Geometry box",
        "requires": "mm9_16_4"
      },
      {
        "id": "mc9_16_5",
        "text": "Prepare Tracing paper",
        "requires": "mm9_16_5"
      }
    ],
    "procedure": [
      "Take a hardboard sheet of a convenient size and paste a white paper on it.",
      "Cut out a triangle from a drawing sheet/glazed paper and name it as ∆ABC and paste it on the hardboard,.",
      "Produce the side BC of the triangle to a point D."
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
      "This property is useful in solving many geometrical problems."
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
      "This property is useful in solving many geometrical problems."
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
          "q": "If two interior opposite angles of a triangle are 48° and 67°, find the exterior angle.",
          "a": "Exterior angle = 48° + 67° = 115°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 16 (Exterior Angle Property of Triangle).",
        "a": "To verify that an exterior angle of a triangle equals the sum of its two interior opposite angles (∠ACD = ∠A + ∠B)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Exterior Angle Property of Triangle'.",
        "a": "Used in rapid angle calculations in polygons, optics deviation proofs, and Olympiad geometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If two interior opposite angles of a triangle are 48° and 67°, find the exterior angle.",
        "a": "Exterior angle = 48° + 67° = 115°."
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
      "unit": 2,
      "mathMode": "quad_sum"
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
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_1",
        "label": "Coloured drawing sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_2",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_4",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_5",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_17_6",
        "label": "Tracing paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_17_0",
        "text": "Prepare White paper",
        "requires": "mm9_17_0"
      },
      {
        "id": "mc9_17_1",
        "text": "Prepare Coloured drawing sheet",
        "requires": "mm9_17_1"
      },
      {
        "id": "mc9_17_2",
        "text": "Prepare Cutter",
        "requires": "mm9_17_2"
      },
      {
        "id": "mc9_17_3",
        "text": "Prepare Adhesive",
        "requires": "mm9_17_3"
      },
      {
        "id": "mc9_17_4",
        "text": "Prepare Geometry box",
        "requires": "mm9_17_4"
      },
      {
        "id": "mc9_17_5",
        "text": "Prepare Sketch pens",
        "requires": "mm9_17_5"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard piece of a convenient size and paste a white paper on it.",
      "Cut out a quadrilateral ABCD from a drawing sheet and paste it on the cardboard [see ].",
      "Make cut-outs of all the four angles of the quadrilateral with the help of a tracing paper [see ]"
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
      "This property can be used in solving problems relating to special types of\nquadrilaterals, such as trapeziums, parallelograms, rhombuses, etc."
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
      "This property can be used in solving problems relating to special types of\nquadrilaterals, such as trapeziums, parallelograms, rhombuses, etc."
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
          "q": "Three angles of a quadrilateral are 85°, 95°, and 70°. Find the fourth angle.",
          "a": "360° − (85° + 95° + 70°) = 360° − 250° = 110°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 17 (Angle Sum of a Quadrilateral (360°)).",
        "a": "To verify that the sum of the four interior angles of any quadrilateral is 360° (splitting it along a diagonal into two 180° triangles)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Angle Sum of a Quadrilateral (360°)'.",
        "a": "Used in land surveying, architecture, tiling/tessellations, and polygon geometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Three angles of a quadrilateral are 85°, 95°, and 70°. Find the fourth angle.",
        "a": "360° − (85° + 95° + 70°) = 360° − 250° = 110°."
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
      "unit": 2,
      "mathMode": "para_same_base"
    },
    "theory": [
      "Take the cut-out angle and compare it with other two angles ∠A is greater than both ∠B and ∠C. i.e., the angle opposite the longer side is greater than the angle opposite the other side."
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
        "label": "The longer side has the greater angle",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_1",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_2",
        "label": "Tracing paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_3",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_4",
        "label": "Cardboard sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_18_5",
        "label": "Sketch pens",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_18_0",
        "text": "Prepare The longer side has the greater angle",
        "requires": "mm9_18_0"
      },
      {
        "id": "mc9_18_1",
        "text": "Prepare Scissors",
        "requires": "mm9_18_1"
      },
      {
        "id": "mc9_18_2",
        "text": "Prepare Tracing paper",
        "requires": "mm9_18_2"
      },
      {
        "id": "mc9_18_3",
        "text": "Prepare Geometry box",
        "requires": "mm9_18_3"
      },
      {
        "id": "mc9_18_4",
        "text": "Prepare Cardboard sheet",
        "requires": "mm9_18_4"
      },
      {
        "id": "mc9_18_5",
        "text": "Prepare Sketch pens",
        "requires": "mm9_18_5"
      }
    ],
    "procedure": [
      "Take a piece of cardboard of a convenient size and paste a white paper on it.",
      "Cut out a ∆ABC from a coloured paper and paste it on the cardboard [see ].",
      "Measure the lengths of the sides of ∆ABC.",
      "Colour all the angles of the triangle ABC.",
      "Make the cut-out of the angle opposite to the longest side using a tracing paper [see ]."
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
      "The result may be used in solving different geometrical problems."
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
      "The result may be used in solving different geometrical problems."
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
          "q": "Does shearing a parallelogram sideways along its top parallel line change its area?",
          "a": "No — base and perpendicular height stay unchanged, so Area = b × h stays constant."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 18 (Parallelograms on Same Base).",
        "a": "To verify that parallelograms on the same base and between the same parallels are equal in area (Area = base × height)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Parallelograms on Same Base'.",
        "a": "Used in deriving area formulas of triangles/trapeziums and understanding Cavalieri's shear invariance."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Does shearing a parallelogram sideways along its top parallel line change its area?",
        "a": "No — base and perpendicular height stay unchanged, so Area = b × h stays constant."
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
      "unit": 2,
      "mathMode": "para_diag"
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
        "label": "Two wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_19_1",
        "label": "Nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_19_2",
        "label": "Elastic strings",
        "kind": "apparatus"
      },
      {
        "id": "mm9_19_3",
        "label": "Graph paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_19_0",
        "text": "Prepare Two wooden strips",
        "requires": "mm9_19_0"
      },
      {
        "id": "mc9_19_1",
        "text": "Prepare Nails",
        "requires": "mm9_19_1"
      },
      {
        "id": "mc9_19_2",
        "text": "Prepare Elastic strings",
        "requires": "mm9_19_2"
      },
      {
        "id": "mc9_19_3",
        "text": "Prepare Graph paper",
        "requires": "mm9_19_3"
      }
    ],
    "procedure": [
      "Take a rectangular piece of plywood of convenient size and paste a graph paper on it.",
      "Fix two horizontal wooden strips on it parallel to each other [see ]."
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
      "In finding the area of a\nparallelogram, by counting\nsquares, find the number of\ncomplete squares, half squares,\nmore than half squares. Less than\nhalf squares may be ignored."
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
          "q": "In parallelogram ABCD, if diagonal AC = 14 cm, find OA.",
          "a": "Diagonals bisect each other: OA = AC / 2 = 7 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 19 (Parallelogram Diagonal Bisection).",
        "a": "To verify that the diagonals of a parallelogram bisect each other (OA = OC and OB = OD) and each diagonal divides it into two congruent triangles of equal area."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Parallelogram Diagonal Bisection'.",
        "a": "Used in engineering pantographs, structural cross-bracing, and vector addition (parallelogram law)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In parallelogram ABCD, if diagonal AC = 14 cm, find OA.",
        "a": "Diagonals bisect each other: OA = AC / 2 = 7 cm."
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
      "unit": 2,
      "mathMode": "tri_same_base"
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
        "label": "Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_1",
        "label": "Pair of wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_2",
        "label": "Colour box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_3",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_4",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_5",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_20_6",
        "label": "Geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_20_0",
        "text": "Prepare Graph paper",
        "requires": "mm9_20_0"
      },
      {
        "id": "mc9_20_1",
        "text": "Prepare Pair of wooden strips",
        "requires": "mm9_20_1"
      },
      {
        "id": "mc9_20_2",
        "text": "Prepare Colour box",
        "requires": "mm9_20_2"
      },
      {
        "id": "mc9_20_3",
        "text": "Prepare Scissors",
        "requires": "mm9_20_3"
      },
      {
        "id": "mc9_20_4",
        "text": "Prepare Cutter",
        "requires": "mm9_20_4"
      },
      {
        "id": "mc9_20_5",
        "text": "Prepare Adhesive",
        "requires": "mm9_20_5"
      }
    ],
    "procedure": [
      "Cut a rectangular plywood of a convenient size.",
      "Paste a graph paper on it.",
      "Fix any two horizontal wooden strips on it which are parallel to each other.",
      "Fix two points A and B on the paper along the first strip (base strip).",
      "Fix a pin at a point, say at C, on the second strip.",
      "Join C to A and B."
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
          "q": "Two triangles share base 10 cm between parallels 6 cm apart. What is the area of each?",
          "a": "Area = ½ × 10 × 6 = 30 cm² (equal for both regardless of vertex shift)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 20 (Triangles on Same Base & Parallels).",
        "a": "To verify that triangles on the same base and between the same parallels have equal area (Area = ½ × base × height)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Triangles on Same Base & Parallels'.",
        "a": "Used in land-area redistribution proofs and physics impulse/work triangle area graphs."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Two triangles share base 10 cm between parallels 6 cm apart. What is the area of each?",
        "a": "Area = ½ × 10 × 6 = 30 cm² (equal for both regardless of vertex shift)."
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
      "unit": 3,
      "mathMode": "tri_para_ratio"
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
        "label": "Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_1",
        "label": "Colour box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_2",
        "label": "A pair of wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_3",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_4",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_5",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_21_6",
        "label": "Geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_21_0",
        "text": "Prepare Graph paper",
        "requires": "mm9_21_0"
      },
      {
        "id": "mc9_21_1",
        "text": "Prepare Colour box",
        "requires": "mm9_21_1"
      },
      {
        "id": "mc9_21_2",
        "text": "Prepare A pair of wooden strips",
        "requires": "mm9_21_2"
      },
      {
        "id": "mc9_21_3",
        "text": "Prepare Scissors",
        "requires": "mm9_21_3"
      },
      {
        "id": "mc9_21_4",
        "text": "Prepare Cutter",
        "requires": "mm9_21_4"
      },
      {
        "id": "mc9_21_5",
        "text": "Prepare Adhesive",
        "requires": "mm9_21_5"
      }
    ],
    "procedure": [
      "Take a rectangular plywood sheet.",
      "Paste a graph paper on it.",
      "Take any pair of wooden strips or wooden scale and fix these two horizontally so that they are parallel.",
      "Fix any two points A and B on the base strip (say Strip I) and take any two points C and D on the second strip (say Strip II) such that AB = CD.",
      "Take any point P on the second strip and join it to A and B [see ]."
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
          "q": "A parallelogram on the same base and parallels as a triangle has area 48 cm². Find the triangle's area.",
          "a": "Area(△) = ½ × 48 = 24 cm²."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 21 (Ratio of Areas: Triangle & Parallelogram).",
        "a": "To verify that if a triangle and a parallelogram lie on the same base and between the same parallels, Area(△) = ½ × Area(▱)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Ratio of Areas: Triangle & Parallelogram'.",
        "a": "Connects triangle area directly to parallelogram/rectangle area across mensuration and physics."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A parallelogram on the same base and parallels as a triangle has area 48 cm². Find the triangle's area.",
        "a": "Area(△) = ½ × 48 = 24 cm²."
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
      "unit": 3,
      "mathMode": "centre_angle"
    },
    "theory": [
      "Place the two cut-outs of ∠BAC on the cut-out of angle BOC, adjacent to each as shown in the. Clearly, 2 ∠BAC = ∠BOC, i.e., the angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle."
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
        "label": "Coloured drawing sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_1",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_2",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_4",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_22_5",
        "label": "Transparent sheet",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_22_0",
        "text": "Prepare Coloured drawing sheets",
        "requires": "mm9_22_0"
      },
      {
        "id": "mc9_22_1",
        "text": "Prepare Scissors",
        "requires": "mm9_22_1"
      },
      {
        "id": "mc9_22_2",
        "text": "Prepare Sketch pens",
        "requires": "mm9_22_2"
      },
      {
        "id": "mc9_22_3",
        "text": "Prepare Adhesive",
        "requires": "mm9_22_3"
      },
      {
        "id": "mc9_22_4",
        "text": "Prepare Geometry box",
        "requires": "mm9_22_4"
      },
      {
        "id": "mc9_22_5",
        "text": "Prepare Transparent sheet",
        "requires": "mm9_22_5"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard of a convenient size and paste a white paper on it.",
      "Cut out a circle of suitable radius on a coloured drawing sheet and paste on the cardboard.",
      "Take two points B and C on the circle to obtain the arc BC [see ].",
      "Join the points B and C to the centre O to obtain an angle subtended by the arc BC at the centre O.",
      "Take any point A on the remaining part of the circle. Join it to B and C to get ∠BAC subtended by the arc BC on any point A on the remaining part of the circle [see ].",
      "Make a cut-out of ∠BOC and two cut- outs of angle BAC, using transparent sheet [see ]."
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
        "q": "State the objective and mathematical principle verified in Activity 22 (Angle at Centre = 2 × Angle at Circle).",
        "a": "To verify that the angle subtended by an arc at the centre of a circle is double the angle subtended by it at any point on the remaining circumference (∠AOB = 2∠ACB)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Angle at Centre = 2 × Angle at Circle'.",
        "a": "Directly proves Thales's theorem (angle in a semicircle = 90°); used in surveying and optics."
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
      "unit": 3,
      "mathMode": "same_segment"
    },
    "theory": [
      "Put the cut-outs of ∠ACB and ∠ADB on each other such that vertex C falls on vertex D. In, ∠ACB covers ∠ADB completely. So, ∠ACB = ∠ADB."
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
        "label": "Coloured glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_1",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_2",
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm9_23_3",
        "label": "White paper and adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_23_0",
        "text": "Prepare Coloured glazed papers",
        "requires": "mm9_23_0"
      },
      {
        "id": "mc9_23_1",
        "text": "Prepare Scissors",
        "requires": "mm9_23_1"
      },
      {
        "id": "mc9_23_2",
        "text": "Prepare Cardboard",
        "requires": "mm9_23_2"
      },
      {
        "id": "mc9_23_3",
        "text": "Prepare White paper and adhesive",
        "requires": "mm9_23_3"
      }
    ],
    "procedure": [
      "Take a cardboard of suitable size and paste a white paper on it.",
      "Take a sheet of glazed paper and draw a circle of radius a units on it [see ].",
      "Make a cut-out of the circle and paste it on the cardboard.",
      "Take two points A and B on the circle and join them to form chord AB [see ].",
      "Now take two points C and D on the circle in the same segment and join AC, BC, AD and BD [see ].",
      "Take replicas of the angles ∠ACB and ∠ADB."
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
          "q": "In a circle, ∠ACB = 42° where A, B, C, D lie on the circle with C, D on the same side of AB. Find ∠ADB.",
          "a": "Angles in the same segment are equal, so ∠ADB = 42°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 23 (Angles in Same Segment of Circle).",
        "a": "To verify that angles subtended by the same chord/arc in the same segment of a circle are always equal (∠ACB = ∠ADB)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Angles in Same Segment of Circle'.",
        "a": "Used in maritime navigation (danger angle), camera optics, and circle-theorem proofs."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In a circle, ∠ACB = 42° where A, B, C, D lie on the circle with C, D on the same side of AB. Find ∠ADB.",
        "a": "Angles in the same segment are equal, so ∠ADB = 42°."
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
      "unit": 3,
      "mathMode": "cyclic_quad"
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_1",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_2",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_24_4",
        "label": "Transparent sheet",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_24_0",
        "text": "Prepare Geometry box",
        "requires": "mm9_24_0"
      },
      {
        "id": "mc9_24_1",
        "text": "Prepare Scissors",
        "requires": "mm9_24_1"
      },
      {
        "id": "mc9_24_2",
        "text": "Prepare Sketch pens",
        "requires": "mm9_24_2"
      },
      {
        "id": "mc9_24_3",
        "text": "Prepare Adhesive",
        "requires": "mm9_24_3"
      },
      {
        "id": "mc9_24_4",
        "text": "Prepare Transparent sheet",
        "requires": "mm9_24_4"
      }
    ],
    "procedure": [
      "Take a chart paper and draw a circle of radius on it.",
      "In the circle, draw a quadrilateral so that all the four vertices of the quadrilateral lie on the circle. Name the angles and colour them.",
      "Make the cut-outs of the angles."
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
          "q": "In cyclic quadrilateral ABCD, ∠A = 78°. Find ∠C.",
          "a": "∠C = 180° − 78° = 102°."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 24 (Cyclic Quadrilateral Opposite Angles).",
        "a": "To verify that opposite angles of a cyclic quadrilateral are supplementary (∠A + ∠C = 180° and ∠B + ∠D = 180°)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Cyclic Quadrilateral Opposite Angles'.",
        "a": "Used to test whether four points lie on a single circle (concyclic points) and in architectural arches."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In cyclic quadrilateral ABCD, ∠A = 78°. Find ∠C.",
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
      "unit": 3,
      "mathMode": "circle_area"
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
        "label": "Thermocol",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_1",
        "label": "Coloured glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_2",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_25_3",
        "label": "Scissors",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_25_0",
        "text": "Prepare Thermocol",
        "requires": "mm9_25_0"
      },
      {
        "id": "mc9_25_1",
        "text": "Prepare Coloured glazed papers",
        "requires": "mm9_25_1"
      },
      {
        "id": "mc9_25_2",
        "text": "Prepare Adhesive",
        "requires": "mm9_25_2"
      },
      {
        "id": "mc9_25_3",
        "text": "Prepare Scissors",
        "requires": "mm9_25_3"
      }
    ],
    "procedure": [
      "Take a piece of hardboard for the base of the model.",
      "Cut two congruent trapeziums of parallel sides a and b units [see ].",
      "Place them on the hardboard."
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
          "q": "If a circle's radius doubles, how does its area change?",
          "a": "Area = πr² increases by a factor of 2² = 4 times."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 25 (Area of Circle (πr²)).",
        "a": "To derive the area of a circle (A = πr²) by slicing it into equal sectors and arranging them alternately into a rectangle of length πr and breadth r."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Area of Circle (πr²)'.",
        "a": "Used everywhere from pizza/pipe sizing and agricultural irrigation to satellite dish cross-sections."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a circle's radius doubles, how does its area change?",
        "a": "Area = πr² increases by a factor of 2² = 4 times."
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
      "unit": 3,
      "mathMode": "cube_sa"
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
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_1",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_2",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_26_3",
        "label": "Sketch pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_26_0",
        "text": "Prepare Ruler",
        "requires": "mm9_26_0"
      },
      {
        "id": "mc9_26_1",
        "text": "Prepare Cutter",
        "requires": "mm9_26_1"
      },
      {
        "id": "mc9_26_2",
        "text": "Prepare Cellotape",
        "requires": "mm9_26_2"
      },
      {
        "id": "mc9_26_3",
        "text": "Prepare Sketch pen/pencil",
        "requires": "mm9_26_3"
      }
    ],
    "procedure": [
      "Make six identical squares each of side a units, using cardboard and join them as shown in using a cellotape.",
      "Fold the squares along the dotted markings to form a cube [see ]."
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
          "q": "Find the TSA and LSA of a cube of edge 5 cm.",
          "a": "TSA = 6 × 5² = 150 cm²; LSA (4 walls) = 4 × 5² = 100 cm²."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 26 (Surface Area of a Cube (6a²)).",
        "a": "To derive the total surface area of a cube (TSA = 6a²) by unfolding its net into six congruent square faces each of area a²."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Surface Area of a Cube (6a²)'.",
        "a": "Used in packaging design, gift-wrapping calculations, and material estimation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the TSA and LSA of a cube of edge 5 cm.",
        "a": "TSA = 6 × 5² = 150 cm²; LSA (4 walls) = 4 × 5² = 100 cm²."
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
      "unit": 3,
      "mathMode": "cuboid_sa"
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
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_1",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_2",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_27_3",
        "label": "Sketch pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_27_0",
        "text": "Prepare Cellotape",
        "requires": "mm9_27_0"
      },
      {
        "id": "mc9_27_1",
        "text": "Prepare Cutter",
        "requires": "mm9_27_1"
      },
      {
        "id": "mc9_27_2",
        "text": "Prepare Ruler",
        "requires": "mm9_27_2"
      },
      {
        "id": "mc9_27_3",
        "text": "Prepare Sketch pen/pencil",
        "requires": "mm9_27_3"
      }
    ],
    "procedure": [
      "Make two identical rectangles of dimensions a units × b units, two identical rectangles of dimensions b units × c units and two identical rectangles of dimensions c units × a units, using a cardboard and cut them out.",
      "Arrange these six rectangles as shown in to obtain a net for the cuboid to be made.",
      "Fold the rectangles along the dotted markings using cello-tape to form a cuboid [see ]."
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
          "q": "Find the TSA of a cuboid measuring 5 cm × 4 cm × 3 cm.",
          "a": "2(5×4 + 4×3 + 3×5) = 2(20 + 12 + 15) = 94 cm²."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 27 (Surface Area of a Cuboid).",
        "a": "To derive the total surface area of a cuboid (TSA = 2(lb + bh + hl)) by unfolding its net into three pairs of congruent rectangles."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Surface Area of a Cuboid'.",
        "a": "Used in room painting, carton manufacturing, HVAC duct sizing, and shipping box optimisation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the TSA of a cuboid measuring 5 cm × 4 cm × 3 cm.",
        "a": "2(5×4 + 4×3 + 3×5) = 2(20 + 12 + 15) = 94 cm²."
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
      "unit": 3,
      "mathMode": "sector_cone"
    },
    "theory": [
      "Slant height of the cone = radius of the circle = l.",
      "Radius of the base of the cone = r.",
      "Circumference of the base of the cone = Arc length of the sector = 2πr.",
      "Curved surface area of the cone = Area of the sector Arc length = Area of the circle Circumference of the circle × 2 2π π π. 2π = × = r l rl l"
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
        "label": "Acrylic sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_1",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_2",
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_3",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_4",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_5",
        "label": "Nails",
        "kind": "apparatus"
      },
      {
        "id": "mm9_28_6",
        "label": "Marker",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_28_0",
        "text": "Prepare Acrylic sheets",
        "requires": "mm9_28_0"
      },
      {
        "id": "mc9_28_1",
        "text": "Prepare Cellotape",
        "requires": "mm9_28_1"
      },
      {
        "id": "mc9_28_2",
        "text": "Prepare Glazed papers",
        "requires": "mm9_28_2"
      },
      {
        "id": "mc9_28_3",
        "text": "Prepare Sketch pens",
        "requires": "mm9_28_3"
      },
      {
        "id": "mc9_28_4",
        "text": "Prepare White paper",
        "requires": "mm9_28_4"
      },
      {
        "id": "mc9_28_5",
        "text": "Prepare Nails",
        "requires": "mm9_28_5"
      }
    ],
    "procedure": [
      "Take a wooden hardboard of a convenient size and paste a white paper on it.",
      "Cut out a circle of radius l from a acrylic sheet [see ].",
      "Cut out a sector of angle θ degrees from the circle [see ].",
      "Bring together both the radii of the sector to form a cone and paste the ends using a cellotape and fix it on the hardboard [see ]."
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
          "q": "A semicircular sheet (θ = 180°) of radius 14 cm is rolled into a cone. Find base radius r.",
          "a": "r = 14 × (180/360) = 7 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 28 (Cone from a Circular Sector).",
        "a": "To form a right circular cone by rolling a circular sector of radius R and central angle θ, proving slant height l = R and base radius r = Rθ/360°."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Cone from a Circular Sector'.",
        "a": "Used in making conical funnels, party hats, tents, lamp shades, and sheet-metal ducts."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A semicircular sheet (θ = 180°) of radius 14 cm is rolled into a cone. Find base radius r.",
        "a": "r = 14 × (180/360) = 7 cm."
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
      "unit": 3,
      "mathMode": "cyl_cone_vol"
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
        "label": "A hemisphere and a right circular",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_1",
        "label": "Acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_2",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_3",
        "label": "A hollow ball",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_4",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_5",
        "label": "Marker",
        "kind": "apparatus"
      },
      {
        "id": "mm9_29_6",
        "label": "Sand or salt",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_29_0",
        "text": "Prepare A hemisphere and a right circular",
        "requires": "mm9_29_0"
      },
      {
        "id": "mc9_29_1",
        "text": "Prepare Acrylic sheet",
        "requires": "mm9_29_1"
      },
      {
        "id": "mc9_29_2",
        "text": "Prepare Cutter",
        "requires": "mm9_29_2"
      },
      {
        "id": "mc9_29_3",
        "text": "Prepare A hollow ball",
        "requires": "mm9_29_3"
      },
      {
        "id": "mc9_29_4",
        "text": "Prepare Adhesive",
        "requires": "mm9_29_4"
      },
      {
        "id": "mc9_29_5",
        "text": "Prepare Marker",
        "requires": "mm9_29_5"
      }
    ],
    "procedure": [
      "Take a hollow ball of radius, say, a units and cut this ball into two halves [see ].",
      "Make a cone of radius a and height a by cutting a sector of a circle of suitable radius using acrylic sheet and place it on the cardboard [see ].",
      "Make a cylinder of radius a and height a, by cutting a rectangular sheet of a suitable size. Stick it on the cardboard [see ]."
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
          "q": "A cylinder has volume 90 cm³. Find the volume of a cone of the same base and height.",
          "a": "Volume(Cone) = 90 / 3 = 30 cm³."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 29 (Volume of Cylinder vs Cone & Sphere).",
        "a": "To verify experimentally that Volume(Cone) = ⅓ Volume(Cylinder) (3 cone fills fill 1 identical cylinder) and Volume(Hemisphere) = ⅔ Volume(Cylinder)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Volume of Cylinder vs Cone & Sphere'.",
        "a": "Connects volume formulas of cones, spheres, and cylinders used in grain silos, storage tanks, and fluid vessels."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A cylinder has volume 90 cm³. Find the volume of a cone of the same base and height.",
        "a": "Volume(Cone) = 90 / 3 = 30 cm³."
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
      "unit": 3,
      "mathMode": "cyl_csa"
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
        "label": "Experimentally. Coloured chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_30_1",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_30_2",
        "label": "Ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_30_0",
        "text": "Prepare Experimentally. Coloured chart paper",
        "requires": "mm9_30_0"
      },
      {
        "id": "mc9_30_1",
        "text": "Prepare Cellotape",
        "requires": "mm9_30_1"
      },
      {
        "id": "mc9_30_2",
        "text": "Prepare Ruler",
        "requires": "mm9_30_2"
      }
    ],
    "procedure": [
      "Take a rectangular chart paper of length l units and breadth b units [see ].",
      "Fold this paper along its breadth and join the two ends by using cellotape and obtain a cylinder."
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
          "q": "Find the CSA of a cylinder with radius 7 cm and height 10 cm (π = 22/7).",
          "a": "CSA = 2 × (22/7) × 7 × 10 = 440 cm²."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 30 (CSA of Right Circular Cylinder (2πrh)).",
        "a": "To derive the curved surface area of a right circular cylinder (CSA = 2πrh) by unrolling its lateral surface into a rectangle of width 2πr and height h."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'CSA of Right Circular Cylinder (2πrh)'.",
        "a": "Used in label printing for cans, painting cylindrical pillars/tanks, and calculating pipe sheet metal."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the CSA of a cylinder with radius 7 cm and height 10 cm (π = 22/7).",
        "a": "CSA = 2 × (22/7) × 7 × 10 = 440 cm²."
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
      "unit": 3,
      "mathMode": "sphere_sa"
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
        "label": "Cardboard/wooden strips",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_1",
        "label": "Thick sheet of paper",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_2",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_3",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_4",
        "label": "String",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_5",
        "label": "Measuring tape",
        "kind": "apparatus"
      },
      {
        "id": "mm9_31_6",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_31_0",
        "text": "Prepare Cardboard/wooden strips",
        "requires": "mm9_31_0"
      },
      {
        "id": "mc9_31_1",
        "text": "Prepare Thick sheet of paper",
        "requires": "mm9_31_1"
      },
      {
        "id": "mc9_31_2",
        "text": "Prepare Ruler",
        "requires": "mm9_31_2"
      },
      {
        "id": "mc9_31_3",
        "text": "Prepare Cutter",
        "requires": "mm9_31_3"
      },
      {
        "id": "mc9_31_4",
        "text": "Prepare String",
        "requires": "mm9_31_4"
      },
      {
        "id": "mc9_31_5",
        "text": "Prepare Measuring tape",
        "requires": "mm9_31_5"
      }
    ],
    "procedure": [
      "Take a spherical ball and find its diameter by placing it between two vertical boards (or wooden strips) [see ]. Denote the diameter as d.",
      "Mark the topmost part of ball and fix a pin [see ].",
      "Taking support of pin, wrap the ball (spirally) with string completely, so that on the ball no space is left uncovered [see ].",
      "Mark the starting and finishing points on the string, measure the length between these two marks and denote it by l. Slowly, unwind the string from the surface of ball.",
      "On the thick sheet of paper, draw 4 circles of radius ‘r’ (radius equal to the radius of ball).",
      "Start filling the circles [see ] one by one with string that you have wound around the ball."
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
      "This result is useful in finding the cost\nof painting, repairing, constructing\nspherical and hemispherical objects.\nPRECAUTIONS\n• Measure diameter of ball\ncarefully.\n• Wrap the ball completely so\nthat no space is left uncovered.\n• Thinner the string more is the\naccuracy."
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
      "This result is useful in finding the cost\nof painting, repairing, constructing\nspherical and hemispherical objects.\nPRECAUTIONS\n• Measure diameter of ball\ncarefully.\n• Wrap the ball completely so\nthat no space is left uncovered.\n• Thinner the string more is the\naccuracy."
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
          "a": "Surface area grows × 4 (r²); Volume grows × 8 (r³)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 31 (Surface Area of a Sphere (4πr²)).",
        "a": "To verify that the surface area of a sphere equals exactly 4 identical circles of the same radius (SA = 4πr²)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Surface Area of a Sphere (4πr²)'.",
        "a": "Used in planetary science, ball manufacturing, pressure vessels, and heat-transfer engineering."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a sphere's radius doubles, by what factor do its surface area and volume grow?",
        "a": "Surface area grows × 4 (r²); Volume grows × 8 (r³)."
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
      "unit": 3,
      "mathMode": "histogram"
    },
    "theory": [
      "Different numerical values can be taken for a, b, c, d, e and f.",
      "With these numerical values, histograms of equal widths and varying widths can be drawn.",
      "Prepare a frequency distribution table (using tally marks) for digits 0, 1,..., 8, 9 as shown below:"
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_1",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm9_32_4",
        "label": "Cardboard",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_32_0",
        "text": "Prepare Geometry box",
        "requires": "mm9_32_0"
      },
      {
        "id": "mc9_32_1",
        "text": "Prepare Sketch pens",
        "requires": "mm9_32_1"
      },
      {
        "id": "mc9_32_2",
        "text": "Prepare Scissors",
        "requires": "mm9_32_2"
      },
      {
        "id": "mc9_32_3",
        "text": "Prepare Adhesive",
        "requires": "mm9_32_3"
      },
      {
        "id": "mc9_32_4",
        "text": "Prepare Cardboard",
        "requires": "mm9_32_4"
      }
    ],
    "procedure": [
      "Collect data from day to day life such as weights of students in a class and make a frequency distribution table. Case I : For classes of equal widths"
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
      "Histograms are used in presenting large data in a concise form pictorially."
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
      "Histograms are used in presenting large data in a concise form pictorially."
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
          "q": "A class 30–50 (width 20) has frequency 16, minimum class width is 10. Find adjusted bar height.",
          "a": "(16 / 20) × 10 = 8."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 32 (Histograms (Equal & Varying Widths)).",
        "a": "To construct continuous histograms for both equal and unequal class widths (for unequal widths, Bar Height = (Frequency / Class Width) × Minimum Width so Area ∝ Frequency)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Histograms (Equal & Varying Widths)'.",
        "a": "Used in analysing exam score distributions, population age pyramids, rainfall data, and quality control."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A class 30–50 (width 20) has frequency 16, minimum class width is 10. Find adjusted bar height.",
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
      "unit": 3,
      "mathMode": "prob_spinner"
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
        "label": "Note book",
        "kind": "apparatus"
      },
      {
        "id": "mm9_33_1",
        "label": "Pen",
        "kind": "apparatus"
      },
      {
        "id": "mm9_33_2",
        "label": "Ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_33_0",
        "text": "Prepare Note book",
        "requires": "mm9_33_0"
      },
      {
        "id": "mc9_33_1",
        "text": "Prepare Pen",
        "requires": "mm9_33_1"
      },
      {
        "id": "mc9_33_2",
        "text": "Prepare Ruler",
        "requires": "mm9_33_2"
      }
    ],
    "procedure": [
      "Take a telephone directory and select a page at random.",
      "Count the number of telephone numbers on the selected page. Let it be ‘N’.",
      "Unit place of a telephone number can be occupied by any one of the digits 0, 1,..., 9.",
      "Prepare a frequency distribution table for the digits, at unit’s place using tally marks.",
      "Write the frequency of each of the digits 0, 1, 2,...8, 9 from the table.",
      "Find the probability of each digit using the formula for experimental probability."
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
        "q": "State the objective and mathematical principle verified in Activity 33 (Experimental Probability (Spinner/Digits)).",
        "a": "To compare experimental (empirical) probability from repeated random trials against theoretical probability P(E) = favourable / total."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Experimental Probability (Spinner/Digits)'.",
        "a": "Demonstrates the Law of Large Numbers — used in insurance, weather forecasting, and quality sampling."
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
      "unit": 3,
      "mathMode": "prob_dice"
    },
    "theory": [
      "There are 10 groups and each group throws a die 100 times. So, the total number of trials is 1000.",
      "Total number of times 1 has appeared is a Therefore, experimental probability of 1 is P(1)=1000 a Similarly, experimental probability of 2 is P(2)=1000 b, of 3 is P(3)=1000 c, of 4 is P(4)=1000 d, of 5 is P(5)=1000 e, of 6 is P(6)=1000 f"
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
        "label": "Note book",
        "kind": "apparatus"
      },
      {
        "id": "mm9_34_1",
        "label": "Pen",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc9_34_0",
        "text": "Prepare Note book",
        "requires": "mm9_34_0"
      },
      {
        "id": "mc9_34_1",
        "text": "Prepare Pen",
        "requires": "mm9_34_1"
      }
    ],
    "procedure": [
      "Divide the whole class in ten groups say G1, G2, G3,..., G10 of a suitable size.",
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
      "Concept of probability is used by several statistical institutions to estimate/\npredict next action based on available data.\nOutcome\\\nGroup\nNumber of times a number comes up on a die\nTotal\n1\n2\n3\n4\n5\n6\nG1\n----\n----\n----\n----\n----\n----\n100\nG2\n----\n----\n----\n----\n----\n----\n100\nG3\n----\n----\n----\n----\n----\n----\n100..........................................\nG10"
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
      "Concept of probability is used by several statistical institutions to estimate/\npredict next action based on available data.\nOutcome\\\nGroup\nNumber of times a number comes up on a die\nTotal\n1\n2\n3\n4\n5\n6\nG1\n----\n----\n----\n----\n----\n----\n100\nG2\n----\n----\n----\n----\n----\n----\n100\nG3\n----\n----\n----\n----\n----\n----\n100...."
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
          "q": "In 1000 throws of a fair die, about how many times should a '6' appear?",
          "a": "Approximately 1000 × (1/6) ≈ 167 times."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 34 (Experimental Probability of Coin/Dice).",
        "a": "To verify experimentally with large numbers of coin/dice trials that empirical frequency ratio approaches the true theoretical probability (½ for coin, ⅙ for die)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Experimental Probability of Coin/Dice'.",
        "a": "Models real statistical simulations, Monte Carlo methods, and reliability testing."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In 1000 throws of a fair die, about how many times should a '6' appear?",
        "a": "Approximately 1000 × (1/6) ≈ 167 times."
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
      "unit": 1,
      "mathMode": "euclid_hcf"
    },
    "theory": [
      "As per Euclid Division Lemma, represents a = b × 1 + c (q = 1, r = c) (1) represents b = c × 2 + d (q = 2, r = d) (2) represents c = d × 1 + e (q = 1, r = e) (3) and represents d = e × 2 + 0 (q = 2, r = 0) (4) As per assumptions in Euclid Division Algorithm, HCF of a and b = HCF of b and c = HCF of c and d = HCF of d and e The HCF of d and e is equal to e, from (4) above. So, HCF of a and b = e."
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
        "label": "Glazed papers of different colours",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_1",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_2",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_3",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_1_4",
        "label": "Glue etc",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_1_0",
        "text": "Prepare Glazed papers of different colours",
        "requires": "mm10_1_0"
      },
      {
        "id": "mc10_1_1",
        "text": "Prepare Scissors",
        "requires": "mm10_1_1"
      },
      {
        "id": "mc10_1_2",
        "text": "Prepare Ruler",
        "requires": "mm10_1_2"
      },
      {
        "id": "mc10_1_3",
        "text": "Prepare Sketch pen",
        "requires": "mm10_1_3"
      },
      {
        "id": "mc10_1_4",
        "text": "Prepare Glue etc",
        "requires": "mm10_1_4"
      }
    ],
    "procedure": [
      "Cut out one strip of length a units, one strip of length b units (b < a), two strips each of length c units (c < b), one strip of length d units (d < c) and two strips each of length e units (e < d) from the cardboard.",
      "Cover these strips in different colours using glazed papers as shown in to :"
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
      "The process depicted can be used for finding the HCF of two or more numbers,\nwhich is known as finding HCF of numbers by Division Method."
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
      "The process depicted can be used for finding the HCF of two or more numbers,\nwhich is known as finding HCF of numbers by Division Method."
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
          "a": "48 = 18×2 + 12; 18 = 12×1 + 6; 12 = 6×2 + 0 ⇒ HCF = 6."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 1 (HCF by Euclid's Division Lemma).",
        "a": "To find the HCF of two positive integers using Euclid's Division Lemma (a = bq + r, 0 ≤ r < b), visualised as tiling an a×b rectangle with largest possible squares."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'HCF by Euclid's Division Lemma'.",
        "a": "Used in cryptography (RSA/modular arithmetic), tiling/flooring problems, and simplifying fractions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find HCF(48, 18) using Euclid's steps.",
        "a": "48 = 18×2 + 12; 18 = 12×1 + 6; 12 = 6×2 + 0 ⇒ HCF = 6."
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
      "unit": 1,
      "mathMode": "parabola"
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
        "label": "Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_1",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_2",
        "label": "Pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_3",
        "label": "Eraser",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_4",
        "label": "Pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_2_5",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_2_0",
        "text": "Prepare Graph paper",
        "requires": "mm10_2_0"
      },
      {
        "id": "mc10_2_1",
        "text": "Prepare Ruler",
        "requires": "mm10_2_1"
      },
      {
        "id": "mc10_2_2",
        "text": "Prepare Pencil",
        "requires": "mm10_2_2"
      },
      {
        "id": "mc10_2_3",
        "text": "Prepare Eraser",
        "requires": "mm10_2_3"
      },
      {
        "id": "mc10_2_4",
        "text": "Prepare Pen",
        "requires": "mm10_2_4"
      },
      {
        "id": "mc10_2_5",
        "text": "Prepare Adhesive",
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
          "q": "If a quadratic has discriminant D = −12, how many times does its parabola cross the x-axis?",
          "a": "Zero times (no real zeroes, since D < 0)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 2 (Quadratic Polynomial Graph (Parabola)).",
        "a": "To plot a quadratic polynomial y = ax² + bx + c as a parabola, relate sign of a to opening direction, and read real zeroes as x-intercepts."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Quadratic Polynomial Graph (Parabola)'.",
        "a": "Models projectile trajectories, satellite dishes, bridge cables, and profit/loss optimisation curves."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a quadratic has discriminant D = −12, how many times does its parabola cross the x-axis?",
        "a": "Zero times (no real zeroes, since D < 0)."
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
      "unit": 1,
      "mathMode": "linear_pair"
    },
    "theory": [
      "Case I: We obtain the graph The two lines are intersecting at one point P. Co-ordinates of the point P (x,y) give the unique solution for the pair of linear equations (1) and (2). Therefore, the pair of linear equations with 1 1 2 2 a b a b ≠ is consistent and has the unique solution. Case II: We obtain the graph The two lines are coincident. Thus, the pair of linear equations has infinitely many solutions. Therefore, the pair of linear equations with 1 1 1 2 2 2 a b c a b c = = is also consistent as well as dependent. Case III: We obtain the graph The two lines are parallel to each other. This pair of equations has no solution, i.e., the pair of equations with 1 1 1 2 2 2 a b c a b c = ≠ is inconsistent."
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
        "label": "Pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_3_1",
        "label": "Eraser",
        "kind": "apparatus"
      },
      {
        "id": "mm10_3_2",
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_3_3",
        "label": "Glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_3_0",
        "text": "Prepare Pencil",
        "requires": "mm10_3_0"
      },
      {
        "id": "mc10_3_1",
        "text": "Prepare Eraser",
        "requires": "mm10_3_1"
      },
      {
        "id": "mc10_3_2",
        "text": "Prepare Cardboard",
        "requires": "mm10_3_2"
      },
      {
        "id": "mc10_3_3",
        "text": "Prepare Glue",
        "requires": "mm10_3_3"
      }
    ],
    "procedure": [
      "Take a pair of linear equations in two variables of the form a1x + b1y + c1 = 0 (1) a2x + b2y + c2 = 0, (2) where a1, b1, a2, b2, c1 and c2 are all real numbers; a1, b1, a2 and b2 are not simultaneously zero. There may be three cases : Case I : 1 1 2 2 a b a b ≠ Case II: 1 1 1 2 2 2 a b c a b c = = Case III: 1 1 1 2 2 2 a b c a b c = ≠",
      "Obtain the ordered pairs satisfying the pair of linear equations (1) and (2) for each of the above cases.",
      "Take a cardboard of a convenient size and paste a graph paper on it. Draw two perpendicular lines X′OX and YOY′ on the graph paper (see ). Plot the points obtained in Step 2 on different cartesian planes to obtain different graphs [see, and ]."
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
          "a": "Parallel condition k/3 = 2/1 ≠ 5/1 ⇒ k = 6."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 3 (Consistency of Linear Equations Pair).",
        "a": "To check consistency of a pair of linear equations graphically and via coefficient ratios a₁/a₂, b₁/b₂, c₁/c₂ (intersecting = unique, coincident = infinite, parallel = none)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Consistency of Linear Equations Pair'.",
        "a": "Used in break-even business analysis, mixture problems, and systems of constraints."
      },
      {
        "type": "short",
        "source": "end",
        "q": "For what k do kx + 2y = 5 and 3x + y = 1 have no solution?",
        "a": "Parallel condition k/3 = 2/1 ≠ 5/1 ⇒ k = 6."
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
      "unit": 1,
      "mathMode": "quad_solve"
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
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_1",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_3",
        "label": "Marker",
        "kind": "apparatus"
      },
      {
        "id": "mm10_4_4",
        "label": "White chart paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_4_0",
        "text": "Prepare Glazed papers",
        "requires": "mm10_4_0"
      },
      {
        "id": "mc10_4_1",
        "text": "Prepare Adhesive",
        "requires": "mm10_4_1"
      },
      {
        "id": "mc10_4_2",
        "text": "Prepare Scissors",
        "requires": "mm10_4_2"
      },
      {
        "id": "mc10_4_3",
        "text": "Prepare Marker",
        "requires": "mm10_4_3"
      },
      {
        "id": "mc10_4_4",
        "text": "Prepare White chart paper",
        "requires": "mm10_4_4"
      }
    ],
    "procedure": [
      "Take a hardboard of a convenient size and paste a white chart paper on it.",
      "Draw a square of side of length x units, on a pink glazed paper and paste it on the hardboard [see ]. Divide it into 36 unit squares with a marker.",
      "Alongwith each side of the square (outside) paste rectangles of green glazed paper of dimensions x × 1, i.e., 6 × 1 and divide each of them into unit squares with the help of a marker [see ].",
      "Draw 4 squares each of side 1 unit on a yellow glazed paper, cut them out and paste each unit square on each corner."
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
          "q": "What must be added to x² + 6x to make it a perfect square?",
          "a": "(6/2)² = 9 → (x + 3)²."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 4 (Quadratic Formula / Completing Square).",
        "a": "To solve a quadratic equation geometrically by completing the square (transforming x² + bx into a square plus leftover area)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Quadratic Formula / Completing Square'.",
        "a": "Underpins the quadratic formula and vertex form of parabolas across physics kinematics and engineering."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What must be added to x² + 6x to make it a perfect square?",
        "a": "(6/2)² = 9 → (x + 3)²."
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
      "unit": 1,
      "mathMode": "ap_identify"
    },
    "theory": [
      "In, the difference of heights (lengths) of two consecutive strips is not same (uniform). So, it is not an AP.",
      "In, the difference of heights of two consecutive strips is the same (uniform) throughout. So, it is an AP.",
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
        "label": "To identify Arithmetic Progressions in",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_1",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_2",
        "label": "Pen/pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_3",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_4",
        "label": "Squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_5_5",
        "label": "Glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_5_0",
        "text": "Prepare To identify Arithmetic Progressions in",
        "requires": "mm10_5_0"
      },
      {
        "id": "mc10_5_1",
        "text": "Prepare White paper",
        "requires": "mm10_5_1"
      },
      {
        "id": "mc10_5_2",
        "text": "Prepare Pen/pencil",
        "requires": "mm10_5_2"
      },
      {
        "id": "mc10_5_3",
        "text": "Prepare Scissors",
        "requires": "mm10_5_3"
      },
      {
        "id": "mc10_5_4",
        "text": "Prepare Squared paper",
        "requires": "mm10_5_4"
      },
      {
        "id": "mc10_5_5",
        "text": "Prepare Glue",
        "requires": "mm10_5_5"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Take two squared papers (graph paper) of suitable size and paste them on the cardboard."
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
          "q": "Is 3, 7, 11, 15, ... an AP? Find its 10th term.",
          "a": "Yes (d = +4 constant). a₁₀ = 3 + 9×4 = 39."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 5 (Identify Arithmetic Progressions (AP)).",
        "a": "To identify whether a given sequence is an Arithmetic Progression (AP) by checking if consecutive terms have a constant common difference d."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Identify Arithmetic Progressions (AP)'.",
        "a": "Models linear growth, simple interest, seat counts per stadium row, and uniform acceleration."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Is 3, 7, 11, 15, ... an AP? Find its 10th term.",
        "a": "Yes (d = +4 constant). a₁₀ = 3 + 9×4 = 39."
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
      "unit": 1,
      "mathMode": "sum_nat"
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
        "label": "Coloured papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_1",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_2",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_6_3",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_6_0",
        "text": "Prepare Coloured papers",
        "requires": "mm10_6_0"
      },
      {
        "id": "mc10_6_1",
        "text": "Prepare White paper",
        "requires": "mm10_6_1"
      },
      {
        "id": "mc10_6_2",
        "text": "Prepare Cutter",
        "requires": "mm10_6_2"
      },
      {
        "id": "mc10_6_3",
        "text": "Prepare Adhesive",
        "requires": "mm10_6_3"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard of a convenient size and paste a coloured paper on it. Draw a rectangle ABCD of length 11 units and breadth 10 units.",
      "Divide this rectangle into unit squares.",
      "Starting from upper left-most corner, colour one square, 2 squares and so on as shown in the figure."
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
      "Result (2) may be used to find the sum of first n terms of the list of numbers:\n1. 12, 22, 32,...\n2. 13, 23, 33,...\nto be studied in Class XI."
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
      "Result (2) may be used to find the sum of first n terms of the list of numbers:\n1. 12, 22, 32,...\n2. 13, 23, 33,...\nto be studied in Class XI."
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
        "q": "State the objective and mathematical principle verified in Activity 6 (Sum of First n Natural Numbers).",
        "a": "To derive the sum of the first n natural numbers (1 + 2 + … + n = n(n+1)/2) by combining two identical staircases into an n × (n+1) rectangle."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Sum of First n Natural Numbers'.",
        "a": "Used in counting handshakes, series sums, triangular numbers, and algorithm complexity analysis."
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
      "unit": 1,
      "mathMode": "sum_odd"
    },
    "theory": [
      "Starting from the uppermost right corner, the number of balls in first enclosure (blue colour) = 1 (=1 2), the number of balls in first 2 enclosures = 1 + 3 = 4 (=2 2), the number of balls in first 3 enclosures = 1 + 3 + 5 = 9 (=3 2), the number of balls in first 10 enclosures = 1 + 3 + 5 +... + 19 = 100 (=102). This gives the sum of first ten odd natural numbers. This result can be generalised for the sum of first n odd numbers as: Sn = 1 + 3 +......... + (2n – 1) = n² (1)"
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
        "label": "Thermocol balls",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_1",
        "label": "Pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_2",
        "label": "Pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_3",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_4",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_7_5",
        "label": "White paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_7_0",
        "text": "Prepare Thermocol balls",
        "requires": "mm10_7_0"
      },
      {
        "id": "mc10_7_1",
        "text": "Prepare Pins",
        "requires": "mm10_7_1"
      },
      {
        "id": "mc10_7_2",
        "text": "Prepare Pencil",
        "requires": "mm10_7_2"
      },
      {
        "id": "mc10_7_3",
        "text": "Prepare Ruler",
        "requires": "mm10_7_3"
      },
      {
        "id": "mc10_7_4",
        "text": "Prepare Adhesive",
        "requires": "mm10_7_4"
      },
      {
        "id": "mc10_7_5",
        "text": "Prepare White paper",
        "requires": "mm10_7_5"
      }
    ],
    "procedure": [
      "Take a piece of cardboard of a convenient size and paste a white paper on it.",
      "Draw a square of suitable size on it (10 cm × 10 cm).",
      "Divide this square into unit squares.",
      "Fix a thermocol ball in each square with the help of a pin.",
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
          "q": "Find the sum 1 + 3 + 5 + … + 19 (10 terms).",
          "a": "10² = 100."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 7 (Sum of First n Odd Natural Numbers).",
        "a": "To verify visually that the sum of the first n odd natural numbers equals n² (concentric L-shaped layers assemble into an n × n square)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Sum of First n Odd Natural Numbers'.",
        "a": "Demonstrates Galileo's odd-number distance law for free-falling bodies (1 : 3 : 5 : 7...)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the sum 1 + 3 + 5 + … + 19 (10 terms).",
        "a": "10² = 100."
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
      "unit": 1,
      "mathMode": "sum_even"
    },
    "theory": [
      "Starting from the uppermost left corner, the number of balls in first enclosure = 2 ( = 1 ×2), the number of balls in first two enclosures = 2 + 4 = 6 ( = 2 ×3), the number of balls in first three enclosures = 2 + 4 + 6 = 12 ( = 3 ×4), \u0001 the number of balls in first six enclosures = 2 + 4 + 6 + 8 + 10 + 12 = 42 (= 6 × 7) the number of balls in first ten enclosures = 2 +4 + 6 + 8 +... + 20 = 110 (=10 × 11) This gives the sum of first ten even natural numbers. This result can be generalised for the sum of first n even natural numbers as Sn = 2 + 4 + 6 +... + 2n = n × (n + 1) (1)"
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
        "label": "Thermocol balls",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_1",
        "label": "Pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_2",
        "label": "Pencil",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_3",
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_4",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_5",
        "label": "Chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_8_6",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_8_0",
        "text": "Prepare Thermocol balls",
        "requires": "mm10_8_0"
      },
      {
        "id": "mc10_8_1",
        "text": "Prepare Pins",
        "requires": "mm10_8_1"
      },
      {
        "id": "mc10_8_2",
        "text": "Prepare Pencil",
        "requires": "mm10_8_2"
      },
      {
        "id": "mc10_8_3",
        "text": "Prepare Ruler",
        "requires": "mm10_8_3"
      },
      {
        "id": "mc10_8_4",
        "text": "Prepare White paper",
        "requires": "mm10_8_4"
      },
      {
        "id": "mc10_8_5",
        "text": "Prepare Chart paper",
        "requires": "mm10_8_5"
      }
    ],
    "procedure": [
      "Take a piece of cardboard of a convenient size and paste a white paper on it.",
      "Draw a rectangle of suitable size on it (10 cm × 11 cm).",
      "Divide this rectangle into unit squares.",
      "Fix a thermocol ball in each square using a pin as shown in the.",
      "Enclose the balls as shown in the figure."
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
          "q": "Find the sum of the first 20 even natural numbers (2 + 4 + … + 40).",
          "a": "20 × 21 = 420."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 8 (Sum of First n Even Natural Numbers).",
        "a": "To verify visually that the sum of the first n even natural numbers equals n(n+1) by arranging paired tiles into an n × (n+1) rectangle."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Sum of First n Even Natural Numbers'.",
        "a": "Used in discrete math, seating/grid counting, and pairing algorithms."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the sum of the first 20 even natural numbers (2 + 4 + … + 40).",
        "a": "20 × 21 = 420."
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
      "unit": 1,
      "mathMode": "sum_squares"
    },
    "theory": [
      "The strips so arranged look like a stair case.",
      "The first stair is of length a units, the second stair is of length a+d (units), third of a+2d units and so on and each is of breadth 1 unit. So, the areas (in sq. units) of these strips are a, a + d, a + 2d,....., a+9d, respectively.",
      "This arrangement of strips gives a pattern a, a + d, a + 2d, a + 3d,... which is an AP with first term a and the common difference d.",
      "The sum of the areas (in square units) of these strips = a + (a + d) + (a + 2d) +... + (a + 9d) = 10a + 45d (1)",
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
        "label": "Coloured drawing sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm10_9_1",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_9_2",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_9_3",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_9_0",
        "text": "Prepare Coloured drawing sheets",
        "requires": "mm10_9_0"
      },
      {
        "id": "mc10_9_1",
        "text": "Prepare White paper",
        "requires": "mm10_9_1"
      },
      {
        "id": "mc10_9_2",
        "text": "Prepare Cutter",
        "requires": "mm10_9_2"
      },
      {
        "id": "mc10_9_3",
        "text": "Prepare Adhesive",
        "requires": "mm10_9_3"
      }
    ],
    "procedure": [
      "Take a rectangular cardboard of a convenient size and paste a white paper on it. Draw a rectangle ABCD of length (2a+9d) units and breadth 10 units.",
      "Make some rectangular strips of equal length a units and breadth one unit and some strips of length d units and breadth 1 unit, using coloured drawing sheets.",
      "Arrange/paste these strips on the rectangle ABCD."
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
      "This result may be used to find the sum of first n terms of the list of numbers :\n1. 12, 22, 32,...\n2.\n13, 23, 33,...\nto be studied in Class XI.\n \n[\n]\n \n[\n]\n \n[\n]"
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
      "This result may be used to find the sum of first n terms of the list of numbers :\n1. 12, 22, 32,...\n2.\n13, 23, 33,...\nto be studied in Class XI.\n \n[\n]\n \n[\n]\n \n[\n]"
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
          "q": "Find 1² + 2² + 3² + 4² + 5².",
          "a": "5 × 6 × 11 / 6 = 55."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 9 (Sum of First n Squares (n(n+1)(2n+1)/6)).",
        "a": "To verify the sum of squares of the first n natural numbers: Σn² = n(n+1)(2n+1)/6 using stacked unit-square pyramids."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Sum of First n Squares (n(n+1)(2n+1)/6)'.",
        "a": "Used in statistics (variance), physics (moment of inertia), and pyramid cannonball counting."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find 1² + 2² + 3² + 4² + 5².",
        "a": "5 × 6 × 11 / 6 = 55."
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
      "unit": 1,
      "mathMode": "dist_formula"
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
        "label": "Chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_1",
        "label": "Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_2",
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_10_3",
        "label": "Pen/pencil and ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_10_0",
        "text": "Prepare Chart paper",
        "requires": "mm10_10_0"
      },
      {
        "id": "mc10_10_1",
        "text": "Prepare Graph paper",
        "requires": "mm10_10_1"
      },
      {
        "id": "mc10_10_2",
        "text": "Prepare Glue",
        "requires": "mm10_10_2"
      },
      {
        "id": "mc10_10_3",
        "text": "Prepare Pen/pencil and ruler",
        "requires": "mm10_10_3"
      }
    ],
    "procedure": [
      "Paste a chart paper on a cardboard of a convenient size.",
      "Paste the graph paper on the chart paper.",
      "Draw the axes X′OX and Y′OY on the graph paper [see ].",
      "Take two points A(a, b) and B(c,d) on the graph paper and join them to get a line segment AB [see ]."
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
          "q": "Find the distance between (−3, 4) and the origin (0, 0).",
          "a": "√((−3)² + 4²) = √(9 + 16) = √25 = 5 units."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 10 (Distance Formula (Coordinate Plane)).",
        "a": "To verify the Distance Formula d = √[(x₂ − x₁)² + (y₂ − y₁)²] using Pythagoras theorem on a Cartesian right triangle."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Distance Formula (Coordinate Plane)'.",
        "a": "Used in GPS routing, Euclidean geometry classification, robotics, and physics displacements."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the distance between (−3, 4) and the origin (0, 0).",
        "a": "√((−3)² + 4²) = √(9 + 16) = √25 = 5 units."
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
      "unit": 2,
      "mathMode": "section_formula"
    },
    "theory": [
      "Divide the line segment AB internally (in the ratio m:n) at the point C.",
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
        "label": "Chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_1",
        "label": "Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_2",
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_11_3",
        "label": "Geometry box and pen/pencil",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_11_0",
        "text": "Prepare Chart paper",
        "requires": "mm10_11_0"
      },
      {
        "id": "mc10_11_1",
        "text": "Prepare Graph paper",
        "requires": "mm10_11_1"
      },
      {
        "id": "mc10_11_2",
        "text": "Prepare Glue",
        "requires": "mm10_11_2"
      },
      {
        "id": "mc10_11_3",
        "text": "Prepare Geometry box and pen/pencil",
        "requires": "mm10_11_3"
      }
    ],
    "procedure": [
      "Paste a chart paper on a cardboard of a convenient size.",
      "Paste a graph paper on the chart paper.",
      "Draw the axes X′OX and Y′OY on the graph paper [see ]."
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
          "q": "Find the midpoint of (2, −6) and (8, 4).",
          "a": "((2+8)/2, (−6+4)/2) = (5, −1)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 11 (Section Formula (Internal Division)).",
        "a": "To verify the Section Formula P = ((mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n)) for internal division of a line segment in ratio m:n."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Section Formula (Internal Division)'.",
        "a": "Used in computing centres of mass, midpoints, centroids, and 2D/3D computer graphics interpolation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the midpoint of (2, −6) and (8, 4).",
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
      "unit": 2,
      "mathMode": "tri_area_coord"
    },
    "theory": [
      "Calculate the area of the triangle ABC using the formula: Area = ( ) ( ) ( ) 1 2 3 2 3 1 3 1 2 1 – – – 2 x y y x y y x y y + +.",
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
        "label": "Chart paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_1",
        "label": "Graph paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_2",
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_12_3",
        "label": "Pen/pencil and ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_12_0",
        "text": "Prepare Chart paper",
        "requires": "mm10_12_0"
      },
      {
        "id": "mc10_12_1",
        "text": "Prepare Graph paper",
        "requires": "mm10_12_1"
      },
      {
        "id": "mc10_12_2",
        "text": "Prepare Glue",
        "requires": "mm10_12_2"
      },
      {
        "id": "mc10_12_3",
        "text": "Prepare Pen/pencil and ruler",
        "requires": "mm10_12_3"
      }
    ],
    "procedure": [
      "Take a cardboard of convenient size and paste a chart paper on it [see ].",
      "Paste a graph paper on the chart paper.",
      "Draw the axes X′OX and Y′OY on the graph paper [see ]."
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
      "The formula for the area of the triangle is useful in various results in geometry\nsuch as checking collinearity of three points, calculating area of a triangle/\nquadrilateral/polygon."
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
      "The formula for the area of the triangle is useful in various results in geometry\nsuch as checking collinearity of three points, calculating area of a triangle/\nquadrilateral/polygon."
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
          "q": "When are three points A, B, C collinear using the area formula?",
          "a": "When the computed area of △ABC equals exactly 0."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 12 (Area of Triangle (Coordinates)).",
        "a": "To verify the coordinate formula for Area of a Triangle = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)| and test collinearity (Area = 0)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Area of Triangle (Coordinates)'.",
        "a": "Used in GIS/surveying land area calculation from GPS polygon vertices."
      },
      {
        "type": "short",
        "source": "end",
        "q": "When are three points A, B, C collinear using the area formula?",
        "a": "When the computed area of △ABC equals exactly 0."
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
      "unit": 2,
      "mathMode": "similar_shapes"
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
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_1",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_2",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_13_3",
        "label": "Geometry box",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_13_0",
        "text": "Prepare Glue",
        "requires": "mm10_13_0"
      },
      {
        "id": "mc10_13_1",
        "text": "Prepare Sketch pen",
        "requires": "mm10_13_1"
      },
      {
        "id": "mc10_13_2",
        "text": "Prepare Cutter",
        "requires": "mm10_13_2"
      },
      {
        "id": "mc10_13_3",
        "text": "Prepare Geometry box",
        "requires": "mm10_13_3"
      }
    ],
    "procedure": [
      "Take a coloured paper/chart paper. Cut out two triangles ABC and PQR with their corresponding angles equal."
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
      "The concept of similarity is useful in reducing or enlarging images or pictures\nof objects."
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
      "The concept of similarity is useful in reducing or enlarging images or pictures\nof objects."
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
          "q": "If △ABC ∼ △DEF with AB/DE = 2/3 and BC = 8 cm, find EF.",
          "a": "8 / EF = 2 / 3 ⇒ EF = 12 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 13 (Similarity Criteria of Triangles).",
        "a": "To verify the similarity criteria of triangles (AAA/AA, SSS, SAS) showing matching angles give proportional corresponding sides."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Similarity Criteria of Triangles'.",
        "a": "Used in scale models, shadow-height estimation, photography, and architectural blueprints."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If △ABC ∼ △DEF with AB/DE = 2/3 and BC = 8 cm, find EF.",
        "a": "8 / EF = 2 / 3 ⇒ EF = 12 cm."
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
      "unit": 2,
      "mathMode": "similar_squares"
    },
    "theory": [
      "On each of the strips AB and CD, nails are positioned equidistant to each other, such that A1A2 = A2A3 = A3A4 = A4A5, B1B2 = B2B3 = B3B4 = B4B5 C1C2 = C2C3 = C3C4 = C4C5, D1D2 = D2D3 = D3D4 = D4D5",
      "Now in any one quadrilateral say A4C4B4D4. A4O = OB4 = 4 units. Also, D4O = OC4 = 4 units, where 1 unit = distance between two consecutive nails. Therefore, diagonals bisect each other. Therefore, A4C4B4D4 is a parallelogram. Moreover, A4B4 = C4D4 = 4 × 2 = 8 units, i.e., diagonals are equal to each other. In addition to this, A4B4 is perpendicular to C4D4 (The strips are perpendicular to each other). Therefore, A4C4B4D4 is a square. Similarly, we can say that A1C1B1D1, A2C2B2D2, A3C3B3D3 and A5C5B5D5 are all squares.",
      "Now to show similarity of squares, measure A1C1, A2C2, A3C3, A4C4, A5C5, C1B1, C2B2, C3B3, C4B4, C5B5 and so on. Also, find ratios of their corresponding sides such as 2 2 2 2 3 3 3 3 A C C B, A C C B,..."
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
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_14_1",
        "label": "Hammer",
        "kind": "apparatus"
      },
      {
        "id": "mm10_14_2",
        "label": "Nails",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_14_0",
        "text": "Prepare Adhesive",
        "requires": "mm10_14_0"
      },
      {
        "id": "mc10_14_1",
        "text": "Prepare Hammer",
        "requires": "mm10_14_1"
      },
      {
        "id": "mc10_14_2",
        "text": "Prepare Nails",
        "requires": "mm10_14_2"
      }
    ],
    "procedure": [
      "Take two wooden strips say AB and CD.",
      "Join both the strips intersecting each other at right angles at the point O [see ].",
      "Fix five nails at equal distances on each of the strips (on both sides of O) and name them, say A1, A2,......., A5, B1, B2,......., B5, C1, C2,......., C5 and D1, D2,......., D5 [see ]."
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
          "q": "If a square's side increases by scale factor k = 3, how do its perimeter and area change?",
          "a": "Perimeter × 3; Area × 3² = 9."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 14 (System of Similar Squares).",
        "a": "To verify that all squares are always similar to each other regardless of side length (equal 90° angles, all sides scale by the same factor k)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'System of Similar Squares'.",
        "a": "Explains zooming/scaling in digital images, tiles, and pixel grids."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a square's side increases by scale factor k = 3, how do its perimeter and area change?",
        "a": "Perimeter × 3; Area × 3² = 9."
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
      "unit": 2,
      "mathMode": "similar_shapes"
    },
    "theory": [
      "Three wooden strips are fixed at some particular angles.",
      "On each of the strips P, Q, R, nails are positioned at equal distances such that P1P2=P2P3=P3P4=P4P5 on strip P and similarly Q1Q2=Q2Q3=Q3Q4=Q4Q5 and R1R2=R2R3=R3R4=R4R5 on strip Q and R, respectively.",
      "Now take any two triangles say P1Q1R1 and P5Q5R5. Measure the sides P1Q1, P5Q5, P1R1, P5R5, R1Q1 and R5Q5.",
      "Find the ratios 1 1 5 5 PQ P Q, 1 1 5 5 PR P R and 1 1 5 5 R Q R Q.",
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
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_1",
        "label": "Nails",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_2",
        "label": "Cello-tape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_15_3",
        "label": "Hammer",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_15_0",
        "text": "Prepare Adhesive",
        "requires": "mm10_15_0"
      },
      {
        "id": "mc10_15_1",
        "text": "Prepare Nails",
        "requires": "mm10_15_1"
      },
      {
        "id": "mc10_15_2",
        "text": "Prepare Cello-tape",
        "requires": "mm10_15_2"
      },
      {
        "id": "mc10_15_3",
        "text": "Prepare Hammer",
        "requires": "mm10_15_3"
      }
    ],
    "procedure": [
      "Take three wooden strips say P, Q, R and cut one end of each strip [see ]. Using adhesive/tape, join three ends of each strip such that they all lie in different directions [see ].",
      "Fix five nails at equal distances on each of the strips and name them P1, P2,..., P5, Q1, Q2,..., Q5 and R1, R2,..., R5 on strips P, Q and R, respectively [see ]."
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
      "By winding a thread at suitable\nnails, we can obtain non-\nequilateral similar triangles also."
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
          "q": "In a system of similar triangles, if the scale factor is k = 0.5 and the larger side is 14 cm, find the smaller side.",
          "a": "0.5 × 14 = 7 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 15 (System of Similar Triangles).",
        "a": "To study a system of nested/overlapping similar triangles formed by parallel lines, confirming all ratios of corresponding sides remain identical."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'System of Similar Triangles'.",
        "a": "Used in optical projection, pinhole cameras, and perspective drawing."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In a system of similar triangles, if the scale factor is k = 0.5 and the larger side is 14 cm, find the smaller side.",
        "a": "0.5 × 14 = 7 cm."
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
      "unit": 2,
      "mathMode": "bpt"
    },
    "theory": [
      "Set the scale on vertical strips parallel to the base QR of D PQR, say at the points E and F. Measure the distances PE and EQ and also measure the distance PF and FR. It can be easily verified that PE PF EQ FR = This verifies Basic Proportionality Theorem (Thales theorem).",
      "Repeat the activity as stated above, sliding the scale up and down parallel to the base of the triangle PQR and verify the Thales theorem for different positions of the scales."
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
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_1",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_2",
        "label": "Hammer",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_3",
        "label": "Nails",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_4",
        "label": "Bard board",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_5",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_16_6",
        "label": "Pulleys",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_16_0",
        "text": "Prepare Cutter",
        "requires": "mm10_16_0"
      },
      {
        "id": "mc10_16_1",
        "text": "Prepare Adhesive",
        "requires": "mm10_16_1"
      },
      {
        "id": "mc10_16_2",
        "text": "Prepare Hammer",
        "requires": "mm10_16_2"
      },
      {
        "id": "mc10_16_3",
        "text": "Prepare Nails",
        "requires": "mm10_16_3"
      },
      {
        "id": "mc10_16_4",
        "text": "Prepare Bard board",
        "requires": "mm10_16_4"
      },
      {
        "id": "mc10_16_5",
        "text": "Prepare White paper",
        "requires": "mm10_16_5"
      }
    ],
    "procedure": [
      "Cut a piece of hardboard of a convenient size and paste a white paper on it."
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
          "q": "In △ABC, DE ∥ BC with AD = 3, DB = 6, AE = 2. Find EC.",
          "a": "3 / 6 = 2 / EC ⇒ EC = 4."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 16 (Basic Proportionality Theorem (Thales)).",
        "a": "To verify Basic Proportionality Theorem (Thales Theorem): a line drawn parallel to one side of a triangle divides the other two sides in the same ratio (AD/DB = AE/EC)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Basic Proportionality Theorem (Thales)'.",
        "a": "Foundation of scale-drawing instruments, similar triangles, and perspective engineering."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In △ABC, DE ∥ BC with AD = 3, DB = 6, AE = 2. Find EC.",
        "a": "3 / 6 = 2 / EC ⇒ EC = 4."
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
      "unit": 2,
      "mathMode": "sim_area_ratio"
    },
    "theory": [
      "∆AFH contains 4 congruent triangles, with base FH = 2DE.",
      "∆AIL contains 9 congruent triangles, with base IL = 3 DE = 3 2 FH.",
      "In ∆ABC, base BC = 4DE = 2 FH = 4 3 IL.",
      "∆ADE ~ ∆AFH ~ ∆AIL ~ ∆ABC",
      "2 ar( AFH) 4 FH ar( ADE) 1 DE ∆ = = ∆. 2 ar( AIL) 9 IL ar( AFH) 4 FH ∆ = = ∆. 2 ar( ABC) 16 BC ar( AFH) 4 FH ∆ = = ∆ Therefore, areas of similar triangles are proportional to ratio of the squares of their corresponding sides."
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
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_1",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_2",
        "label": "Scissors/cutters",
        "kind": "apparatus"
      },
      {
        "id": "mm10_17_3",
        "label": "White paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_17_0",
        "text": "Prepare Glue",
        "requires": "mm10_17_0"
      },
      {
        "id": "mc10_17_1",
        "text": "Prepare Geometry box",
        "requires": "mm10_17_1"
      },
      {
        "id": "mc10_17_2",
        "text": "Prepare Scissors/cutters",
        "requires": "mm10_17_2"
      },
      {
        "id": "mc10_17_3",
        "text": "Prepare White paper",
        "requires": "mm10_17_3"
      }
    ],
    "procedure": [
      "Take a coloured paper of size 15 cm × 15 cm.",
      "On a white paper, draw a triangle ABC.",
      "Divide the side AB of ∆ABC into some equal parts [say 4 parts].",
      "Through the points of division, draw line segments parallel to BC and through points of division of AC, draw line segments parallel to AB [see ]."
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
      "This result is useful in comparing the areas of two similar figures.\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟"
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
      "This result is useful in comparing the areas of two similar figures.\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟\n \n⎛\n⎝⎜\n⎞\n⎠⎟"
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
          "q": "Two similar triangles have corresponding sides in ratio 2:5. Find the ratio of their areas.",
          "a": "2² : 5² = 4 : 25."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 17 (Ratio of Areas of Similar Triangles).",
        "a": "To verify that the ratio of areas of two similar triangles equals the square of the ratio of their corresponding sides (Area₁/Area₂ = k²)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Ratio of Areas of Similar Triangles'.",
        "a": "Used in map-area scaling, structural strength estimation, and photography enlargements."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Two similar triangles have corresponding sides in ratio 2:5. Find the ratio of their areas.",
        "a": "2² : 5² = 4 : 25."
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
      "unit": 2,
      "mathMode": "sim_area_ratio"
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_18_1",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_18_2",
        "label": "White paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_18_3",
        "label": "Cardboard",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_18_0",
        "text": "Prepare Geometry box",
        "requires": "mm10_18_0"
      },
      {
        "id": "mc10_18_1",
        "text": "Prepare Sketch pen",
        "requires": "mm10_18_1"
      },
      {
        "id": "mc10_18_2",
        "text": "Prepare White paper",
        "requires": "mm10_18_2"
      },
      {
        "id": "mc10_18_3",
        "text": "Prepare Cardboard",
        "requires": "mm10_18_3"
      }
    ],
    "procedure": [
      "Take a cardboard of a convenient size and paste a white paper on it.",
      "Make a triangle (equilateral) on a coloured paper of side x units and cut it out [see ]. Call it a unit triangle.",
      "Make sufficient number of triangles congruent to the unit triangle using coloured papers."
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
          "q": "Two similar polygons have perimeters in ratio 3:4. Find their area ratio.",
          "a": "3² : 4² = 9 : 16."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 18 (Ratio of Sides & Perimeters (Similar)).",
        "a": "To verify that for similar polygons, corresponding sides and perimeters scale by k, while areas scale by k²."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Ratio of Sides & Perimeters (Similar)'.",
        "a": "Used in architectural floor plans and manufacturing scale-ups."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Two similar polygons have perimeters in ratio 3:4. Find their area ratio.",
        "a": "3² : 4² = 9 : 16."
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
      "unit": 2,
      "mathMode": "sim_quad"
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_1",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_2",
        "label": "Eraser",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_3",
        "label": "Drawing pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_4",
        "label": "Glue",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_5",
        "label": "Pins",
        "kind": "apparatus"
      },
      {
        "id": "mm10_19_6",
        "label": "Sketch pens",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_19_0",
        "text": "Prepare Geometry box",
        "requires": "mm10_19_0"
      },
      {
        "id": "mc10_19_1",
        "text": "Prepare Cutter",
        "requires": "mm10_19_1"
      },
      {
        "id": "mc10_19_2",
        "text": "Prepare Eraser",
        "requires": "mm10_19_2"
      },
      {
        "id": "mc10_19_3",
        "text": "Prepare Drawing pins",
        "requires": "mm10_19_3"
      },
      {
        "id": "mc10_19_4",
        "text": "Prepare Glue",
        "requires": "mm10_19_4"
      },
      {
        "id": "mc10_19_5",
        "text": "Prepare Pins",
        "requires": "mm10_19_5"
      }
    ],
    "procedure": [
      "Take a cut-out of the given quadrilateral ABCD from a coloured chart paper and paste it on another chart paper [see ].",
      "Divide the base (here AB) of the quadrilateral ABCD internally in the ratio (given by scale factor) at P [see ].",
      "With the help of ruler (scale), join the diagonal AC of the quadrilateral ABCD.",
      "From P, draw a line-segment PQ||BC, with the help of compasses (set squares or paper folding) meeting AC at R [see ]."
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
      "This activity can be used in day to day life in making pictures (photographs) of\nsame object in different sizes."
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
      "This activity can be used in day to day life in making pictures (photographs) of\nsame object in different sizes."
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
          "q": "If a scale factor is k = 3/4, is the constructed similar figure enlarged or reduced?",
          "a": "Reduced (smaller than the original, since 3/4 < 1)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 19 (Construct Similar Quadrilateral).",
        "a": "To construct a quadrilateral similar to a given one by a chosen scale factor k using parallel lines through proportional division points."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Construct Similar Quadrilateral'.",
        "a": "Direct CAD/drafting application for resizing mechanical parts and building plans."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a scale factor is k = 3/4, is the constructed similar figure enlarged or reduced?",
        "a": "Reduced (smaller than the original, since 3/4 < 1)."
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
      "unit": 2,
      "mathMode": "pythagoras"
    },
    "theory": [
      "∆DPC is right angled at P.",
      "Area of 1 APD= 2 ba ∆ sq. units. Area of 1 PBC= 2 ab ∆ sq. units. Area of 2 1 PCD= 2 c ∆ sq. units.",
      "Area of the trapezium ABCD = ar(∆APD) + ar(∆PBC) + ar(∆PCD) So, ( )( ) 2 1 1 1 1 2 2 2 2 a b a b ab ab c + + = + + ⎛ ⎝⎜ ⎞ ⎠⎟ ⎛ ⎝⎜ ⎞ ⎠⎟ i.e., (a+b)2 = (ab + ab + c²) i.e., a² + b² + 2ab= (ab + ab + c²) i.e., a² + b² = c² Hence, Pythagoras theorem is verified."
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
        "label": "Glazed papers of different colours",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_1",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_20_3",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_20_0",
        "text": "Prepare Glazed papers of different colours",
        "requires": "mm10_20_0"
      },
      {
        "id": "mc10_20_1",
        "text": "Prepare Geometry box",
        "requires": "mm10_20_1"
      },
      {
        "id": "mc10_20_2",
        "text": "Prepare Scissors",
        "requires": "mm10_20_2"
      },
      {
        "id": "mc10_20_3",
        "text": "Prepare Adhesive",
        "requires": "mm10_20_3"
      }
    ],
    "procedure": [
      "Take a glazed paper and draw a right angled triangle whose base is ‘b’ units and perpendicular is ‘a’ units.",
      "Take another glazed paper and draw a right angled triangle whose base is ‘a’ units and perpendicular is ‘b’ units."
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
          "q": "Is (7, 24, 25) a right-angled triangle?",
          "a": "7² + 24² = 49 + 576 = 625 = 25² ⇒ Yes!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 20 (Pythagoras Theorem (Cut-Out Proof)).",
        "a": "To verify Pythagoras Theorem (a² + b² = c²) by cutting out squares on the two legs and rearranging them exactly onto the square on the hypotenuse."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Pythagoras Theorem (Cut-Out Proof)'.",
        "a": "Fundamental in construction right-angles, navigation, physics vectors, and trigonometry."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Is (7, 24, 25) a right-angled triangle?",
        "a": "7² + 24² = 49 + 576 = 625 = 25² ⇒ Yes!"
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
      "unit": 3,
      "mathMode": "pythagoras"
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
        "label": "Glazed papers",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_1",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_21_3",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_21_0",
        "text": "Prepare Glazed papers",
        "requires": "mm10_21_0"
      },
      {
        "id": "mc10_21_1",
        "text": "Prepare Geometry box",
        "requires": "mm10_21_1"
      },
      {
        "id": "mc10_21_2",
        "text": "Prepare Scissors",
        "requires": "mm10_21_2"
      },
      {
        "id": "mc10_21_3",
        "text": "Prepare Adhesive",
        "requires": "mm10_21_3"
      }
    ],
    "procedure": [
      "Take a chart paper and draw a right angled triangle whose sides are a, b and c units,.",
      "Make three replicas of the triangle from different coloured chart papers.",
      "Paste all the four triangles to make a square.",
      "Name the square as PQRS whose side is c units."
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
          "q": "A right triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.",
          "a": "√(13² − 5²) = √(169 − 25) = √144 = 12 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 21 (Pythagoras Theorem (Alternative Proof)).",
        "a": "To verify Pythagoras Theorem using an alternative dissection/rearrangement proof (matching right-triangle cut-outs inside a larger square)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Pythagoras Theorem (Alternative Proof)'.",
        "a": "Confirms algebraic equivalence (a+b)² = c² + 4(½ab) ⇒ a² + b² = c²."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A right triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.",
        "a": "√(13² − 5²) = √(169 − 25) = √144 = 12 cm."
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
      "unit": 3,
      "mathMode": "tangent_perp"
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
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_22_1",
        "label": "Scissors/cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_22_2",
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_22_3",
        "label": "Cardboard",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_22_0",
        "text": "Prepare Adhesive",
        "requires": "mm10_22_0"
      },
      {
        "id": "mc10_22_1",
        "text": "Prepare Scissors/cutter",
        "requires": "mm10_22_1"
      },
      {
        "id": "mc10_22_2",
        "text": "Prepare Geometry box",
        "requires": "mm10_22_2"
      },
      {
        "id": "mc10_22_3",
        "text": "Prepare Cardboard",
        "requires": "mm10_22_3"
      }
    ],
    "procedure": [
      "Take a coloured chart paper of a convenient size and draw a circle of a suitable radius on it. Cut out this circle and paste it on a cardboard.",
      "Take points P, Q and R on the circle [see ].",
      "Through the points P, Q and R form a number of creases and select those which touch the circle. These creases will be tangents to the circle."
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
          "q": "What angle does a tangent make with the radius at the point of contact?",
          "a": "Always exactly 90° (perpendicular)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 22 (Tangent ⊥ Radius at Point of Contact).",
        "a": "To verify that the tangent at any point of a circle is perpendicular to the radius drawn through the point of contact (OA ⊥ PA, ∠OAP = 90°)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Tangent ⊥ Radius at Point of Contact'.",
        "a": "Used in road curves, gear teeth, pulley belts, and physics centripetal-motion velocity vectors."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What angle does a tangent make with the radius at the point of contact?",
        "a": "Always exactly 90° (perpendicular)."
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
      "unit": 3,
      "mathMode": "tangent_count"
    },
    "theory": [
      "If the point P is outside the circle, there are two tangents PA and PB",
      "If the point P is on the circle, there is only one tangent at P.",
      "If the point P is inside the circle, there is no tangent at P to the circle.."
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_1",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_2",
        "label": "Different coloured sheets",
        "kind": "apparatus"
      },
      {
        "id": "mm10_23_3",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_23_0",
        "text": "Prepare Geometry box",
        "requires": "mm10_23_0"
      },
      {
        "id": "mc10_23_1",
        "text": "Prepare Cutter",
        "requires": "mm10_23_1"
      },
      {
        "id": "mc10_23_2",
        "text": "Prepare Different coloured sheets",
        "requires": "mm10_23_2"
      },
      {
        "id": "mc10_23_3",
        "text": "Prepare Adhesive",
        "requires": "mm10_23_3"
      }
    ],
    "procedure": [
      "Take a cardboard of a suitable size and paste a coloured sheet on it.",
      "Draw a circle of suitable radius on a coloured sheet and cut it out [see ]."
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
          "q": "How many tangents can be drawn to a circle from a point strictly inside it?",
          "a": "Zero (every line through an interior point cuts the circle at two points — a secant)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 23 (Number of Tangents from a Point).",
        "a": "To verify the number of tangents from a point P: 0 if P is inside the circle, 1 if P is on the circle, and 2 if P is outside the circle."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Number of Tangents from a Point'.",
        "a": "Helps analyse sightlines, horizon geometry from space, and belt-drive contact points."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How many tangents can be drawn to a circle from a point strictly inside it?",
        "a": "Zero (every line through an interior point cuts the circle at two points — a secant)."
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
      "unit": 3,
      "mathMode": "tangent_equal"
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_24_1",
        "label": "Sketch pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_24_2",
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_24_3",
        "label": "Cutter and glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_24_0",
        "text": "Prepare Geometry box",
        "requires": "mm10_24_0"
      },
      {
        "id": "mc10_24_1",
        "text": "Prepare Sketch pen",
        "requires": "mm10_24_1"
      },
      {
        "id": "mc10_24_2",
        "text": "Prepare Scissors",
        "requires": "mm10_24_2"
      },
      {
        "id": "mc10_24_3",
        "text": "Prepare Cutter and glue",
        "requires": "mm10_24_3"
      }
    ],
    "procedure": [
      "Draw a circle of any radius, say a units, with centre O on a coloured glazed paper of a convenient size [see ].",
      "Take any point P outside the circle.",
      "Place a ruler touching the point P and the circle, lift the paper and fold it to create a crease passing through P [see ]."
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
      "This result is useful in solving problems in geometry and mensuration."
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
      "This result is useful in solving problems in geometry and mensuration."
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
          "q": "Circle radius = 5 cm, external point P is 13 cm from centre O. Find tangent PA.",
          "a": "PA = √(13² − 5²) = √144 = 12 cm."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 24 (Equal Lengths of External Tangents).",
        "a": "To verify that the two tangents drawn from an external point P to a circle are always equal in length (PA = PB = √(OP² − r²))."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Equal Lengths of External Tangents'.",
        "a": "Used in satellite horizon range, circle-inscribed triangle lengths, and symmetric pulley drives."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Circle radius = 5 cm, external point P is 13 cm from centre O. Find tangent PA.",
        "a": "PA = √(13² − 5²) = √144 = 12 cm."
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
      "unit": 3,
      "mathMode": "clinometer"
    },
    "theory": [
      "Using the knowledge of trigonometric ratios, we have : H – tan θ= h d, where H is the height of the building. i.e., H = h + dtanθ"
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
        "label": "A measuring tape 50 m long",
        "kind": "apparatus"
      },
      {
        "id": "mm10_25_1",
        "label": "Table or stool",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_25_0",
        "text": "Prepare A measuring tape 50 m long",
        "requires": "mm10_25_0"
      },
      {
        "id": "mc10_25_1",
        "text": "Prepare Table or stool",
        "requires": "mm10_25_1"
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
      "1. A clinometer can be used in measuring an angle of elevation and an angle of\ndepression.\n2. It can be used in measuring the heights of distant (inaccessible) objects,\nwhere it is difficult to measure the height directly."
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
      "1. A clinometer can be used in measuring an angle of elevation and an angle of\ndepression.\n2. It can be used in measuring the heights of distant (inaccessible) objects,\nwhere it is difficult to measure the height directly."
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
          "q": "Standing 20 m from a tower, angle of elevation is 45° and eye height is 1.5 m. Find tower height.",
          "a": "H = 20 × tan 45° + 1.5 = 20 + 1.5 = 21.5 m."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 25 (Clinometer — Height of a Building).",
        "a": "To construct a clinometer and use trigonometry (H = d·tan θ + h_eye) to measure the height of tall buildings/trees indirectly."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Clinometer — Height of a Building'.",
        "a": "Used by surveyors, civil engineers, foresters, and astronomers to measure inaccessible heights."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Standing 20 m from a tower, angle of elevation is 45° and eye height is 1.5 m. Find tower height.",
        "a": "H = 20 × tan 45° + 1.5 = 20 + 1.5 = 21.5 m."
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
      "unit": 3,
      "mathMode": "circle_area"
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
        "label": "Scissors",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_1",
        "label": "Cardboard",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_2",
        "label": "Thick sheet of paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_3",
        "label": "Adhesive",
        "kind": "apparatus"
      },
      {
        "id": "mm10_26_4",
        "label": "Ruler",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_26_0",
        "text": "Prepare Scissors",
        "requires": "mm10_26_0"
      },
      {
        "id": "mc10_26_1",
        "text": "Prepare Cardboard",
        "requires": "mm10_26_1"
      },
      {
        "id": "mc10_26_2",
        "text": "Prepare Thick sheet of paper",
        "requires": "mm10_26_2"
      },
      {
        "id": "mc10_26_3",
        "text": "Prepare Adhesive",
        "requires": "mm10_26_3"
      },
      {
        "id": "mc10_26_4",
        "text": "Prepare Ruler",
        "requires": "mm10_26_4"
      }
    ],
    "procedure": [
      "Draw a circle of radius say r units on a thick sheet of paper, cut it out and paste it on the cardboard.",
      "Cut the coloured threads of different sizes in pairs.",
      "Fill up the circle by pasting one set of coloured threads of different sizes in concentric pattern so that there is no gap left in between the threads.",
      "Arrange the other set of coloured threads starting from smallest to the largest in the pattern shown in. Last thread will be of same colour and same length as that of the outermost thread of the circle."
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
      "Thinner the thread more is the\naccuracy. is not drawn to\nscale."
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
          "q": "Find the area of a circle of radius 7 cm (π = 22/7).",
          "a": "(22/7) × 7² = 154 cm²."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 26 (Area of a Circle (Sector Cut-Out)).",
        "a": "To derive the area of a circle (A = πr²) by arranging equal sectors alternately into an approximate rectangle of length πr and width r."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Area of a Circle (Sector Cut-Out)'.",
        "a": "Used across engineering cross-sections, circular gardens, pipes, and rotational physics."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Find the area of a circle of radius 7 cm (π = 22/7).",
        "a": "(22/7) × 7² = 154 cm²."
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
      "unit": 3,
      "mathMode": "frustum"
    },
    "theory": [
      "The solid obtained is called the frustum of a cone. Its base and top are two circles of different radii. The height of this frustum is the length of the line segment joining the centres of circles at the top and bottom. Slant height of the frustum is the difference of the slant height of the original cone and the slant height of the cut off cone."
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
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_1",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_2",
        "label": "Acrylic sheet",
        "kind": "apparatus"
      },
      {
        "id": "mm10_27_3",
        "label": "Cutter",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_27_0",
        "text": "Prepare Sketch pens",
        "requires": "mm10_27_0"
      },
      {
        "id": "mc10_27_1",
        "text": "Prepare Cellotape",
        "requires": "mm10_27_1"
      },
      {
        "id": "mc10_27_2",
        "text": "Prepare Acrylic sheet",
        "requires": "mm10_27_2"
      },
      {
        "id": "mc10_27_3",
        "text": "Prepare Cutter",
        "requires": "mm10_27_3"
      }
    ],
    "procedure": [
      "Take an acrylic sheet of a convenient size and cut out a circle of suitable radius from it [see ].",
      "Cut out a sector of, say 120º angle, from the circle [see ].",
      "Make a cone from this sector by joining the two ends along the radii of the sector."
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
      "An alternative method to form a frustum\nDraw two concentric circles of radii r 1 and\nr2 (r 1 > r2) on a acrylic sheet. Mark a sector\nof the bigger circle and cut out the shaded\nregion. Now fold it and form a\nfrustum of a cone."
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
          "q": "What two flat shapes bound the top and bottom of a frustum of a cone?",
          "a": "Two parallel circles of different radii (smaller top radius r, larger base radius R)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 27 (Form a Frustum of a Cone).",
        "a": "To construct a frustum of a cone by cutting off a smaller cone parallel to the base of a larger right circular cone."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Form a Frustum of a Cone'.",
        "a": "Models buckets, tumblers, funnels, lamp shades, and loudspeaker cones."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What two flat shapes bound the top and bottom of a frustum of a cone?",
        "a": "Two parallel circles of different radii (smaller top radius r, larger base radius R)."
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
      "unit": 3,
      "mathMode": "frustum"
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
        "label": "Geometry box",
        "kind": "apparatus"
      },
      {
        "id": "mm10_28_1",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_28_2",
        "label": "Cellotape",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_28_0",
        "text": "Prepare Geometry box",
        "requires": "mm10_28_0"
      },
      {
        "id": "mc10_28_1",
        "text": "Prepare Sketch pens",
        "requires": "mm10_28_1"
      },
      {
        "id": "mc10_28_2",
        "text": "Prepare Cellotape",
        "requires": "mm10_28_2"
      }
    ],
    "procedure": [
      "Make a frustum of a cone by cutting a smaller cone from a bigger cone using an acrylic sheet as explained in Activity 27 [see and ].",
      "Name the radii of the bigger cone and smaller cone as r1 and r2, respectively, slant heights of the bigger cone and smaller cone as l1 and l2, respectively and heights as h1 and h2, respectively."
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
      "These results may be used in finding the material required in making containers/\nobjects in the shape of a frustum of a cone and also to find their capacities."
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
      "These results may be used in finding the material required in making containers/\nobjects in the shape of a frustum of a cone and also to find their capacities."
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
          "q": "What does the frustum volume formula reduce to when R = r?",
          "a": "(πh/3)(r² + r² + r²) = πr²h — the volume of a cylinder!"
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 28 (Surface Area & Volume of Frustum).",
        "a": "To derive and apply frustum formulas: slant height l = √[h²+(R−r)²], CSA = π(R+r)l, and Volume = (πh/3)(R² + r² + Rr)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Surface Area & Volume of Frustum'.",
        "a": "Used to compute capacity and sheet material for buckets, conical hoppers, and glasses."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What does the frustum volume formula reduce to when R = r?",
        "a": "(πh/3)(r² + r² + r²) = πr²h — the volume of a cylinder!"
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
      "unit": 3,
      "mathMode": "ogive_less"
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
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_1",
        "label": "Squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_2",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_3",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_4",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_29_5",
        "label": "Glue",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_29_0",
        "text": "Prepare Ruler",
        "requires": "mm10_29_0"
      },
      {
        "id": "mc10_29_1",
        "text": "Prepare Squared paper",
        "requires": "mm10_29_1"
      },
      {
        "id": "mc10_29_2",
        "text": "Prepare Sketch pens",
        "requires": "mm10_29_2"
      },
      {
        "id": "mc10_29_3",
        "text": "Prepare Cellotape",
        "requires": "mm10_29_3"
      },
      {
        "id": "mc10_29_4",
        "text": "Prepare Cutter",
        "requires": "mm10_29_4"
      },
      {
        "id": "mc10_29_5",
        "text": "Prepare Glue",
        "requires": "mm10_29_5"
      }
    ],
    "procedure": [
      "Collect data on heights of the students of a school and make a frequency distribution table, containing, say, five classes as given below: Height a-b b-c c-d d-e e-f Frequency f 1 f 2 f 3 f 4 f 5",
      "Form a cumulative frequency table of less than type of the above data as given below :"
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
          "q": "Which class limit is plotted on the x-axis for a Less-Than Ogive?",
          "a": "Upper class limits (with cumulative frequency rising upward from left to right)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 29 (Less-Than Ogive Curve).",
        "a": "To construct a Less-Than Cumulative Frequency Curve (Ogive) by plotting cumulative frequencies against UPPER class limits and reading the median at y = N/2."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Less-Than Ogive Curve'.",
        "a": "Used in exam percentiles, income distribution curves, and statistical median estimation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which class limit is plotted on the x-axis for a Less-Than Ogive?",
        "a": "Upper class limits (with cumulative frequency rising upward from left to right)."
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
      "unit": 3,
      "mathMode": "ogive_more"
    },
    "theory": [
      "The curve is falling curve with cumulative frequencies falling from higher to lower frequencies. This is called a cumulative frequency curve or an ogive of “more than type”."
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
        "label": "Ruler",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_1",
        "label": "Squared paper",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_2",
        "label": "Sketch pens",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_3",
        "label": "Cellotape",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_4",
        "label": "Cutter",
        "kind": "apparatus"
      },
      {
        "id": "mm10_30_5",
        "label": "Adhesive",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_30_0",
        "text": "Prepare Ruler",
        "requires": "mm10_30_0"
      },
      {
        "id": "mc10_30_1",
        "text": "Prepare Squared paper",
        "requires": "mm10_30_1"
      },
      {
        "id": "mc10_30_2",
        "text": "Prepare Sketch pens",
        "requires": "mm10_30_2"
      },
      {
        "id": "mc10_30_3",
        "text": "Prepare Cellotape",
        "requires": "mm10_30_3"
      },
      {
        "id": "mc10_30_4",
        "text": "Prepare Cutter",
        "requires": "mm10_30_4"
      },
      {
        "id": "mc10_30_5",
        "text": "Prepare Adhesive",
        "requires": "mm10_30_5"
      }
    ],
    "procedure": [
      "Collect data on heights of students of your school and make a frequency distribution table as given below : Height a-b b-c c-d d-e e-f Frequency f 1 f 2 f 3 f 4 f 5",
      "Form a cumulative frequency table of more than type from the above data as given below:"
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
      "On the same squared paper, if for a given frequency distribution, “less than type\nogive” and “more than type ogive” are drawn, then the x-coordinate of the point\nof intersection of these ogives will give the “median” of the data."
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
      "On the same squared paper, if for a given frequency distribution, “less than type\nogive” and “more than type ogive” are drawn, then the x-coordinate of the point\nof intersection of these ogives will give the “median” of the data."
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
          "q": "At what point do Less-Than and More-Than Ogives intersect?",
          "a": "At (Median, N/2)."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 30 (More-Than Ogive Curve).",
        "a": "To construct a More-Than Cumulative Frequency Curve (Ogive) by plotting cumulative frequencies against LOWER class limits and finding median where Less-Than & More-Than curves intersect."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'More-Than Ogive Curve'.",
        "a": "Allows rapid reading of quartiles, percentiles, and median in large grouped datasets."
      },
      {
        "type": "short",
        "source": "end",
        "q": "At what point do Less-Than and More-Than Ogives intersect?",
        "a": "At (Median, N/2)."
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
      "unit": 3,
      "mathMode": "prob_cards"
    },
    "theory": [
      "The probabilities 1 2 3 1 2 10 1 1 2........,,,......, 50 100 150 500 a a a a a a a a a + + + + + + are coming closer to 1 6 and the last probability 1 2 10........ 500 a a a + + + is closest to 1 6. Same will be the case for 1 1 2, 50 100 b b b +, 1 2 3, 150 b b b + + 1 2 10.........., 500 b b b + + + and so on.",
      "The theoretical probability P(E) of an event E (say 1) = P(1) Number of outcomes favourable to E 1 Number of all possible outcomes of the experiment 6 = = Similarly, P (2) = P (3) = P (4) = P (5) = P (6) = 1 6. From Steps (1) and (2), it can be seen that the experimental probability of each number 1, 2, 3, 4, 5 and 6 is very close to the theoretical probability 1 6. Group No. Number of times a die is thrown in a group Total number of times a number comes up 1 2 3 4 5 I 50 a1 = b1 = c1 = d1 = e1 = f1 = II 50 a² = b²= ---- --- ---- ---- III 50 ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- - - ---- ---- ---- --- ---- ---- X 50 ---- ---- ---- --- ---- ---- Total = 500 ---- ---- ---- --- ---- ---- 6",
      "The probabilities 1 100 a, 1 2 200 a a +, 1 2 3 300 a a a + +,..., 1 2 10....... 1000 a a a + + + are coming closer and closer to 1 2."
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
        "label": "Pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_31_2",
        "label": "Sheets of white paper",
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
        "text": "Prepare Pen",
        "requires": "mm10_31_1"
      },
      {
        "id": "mc10_31_2",
        "text": "Prepare Sheets of white paper",
        "requires": "mm10_31_2"
      }
    ],
    "procedure": [
      "Divide the students of the class into ten groups I, II, III, IV, V, VI, VII, VIII, IX and X of suitable size.",
      "Each group will throw a die 50 times and will observe the occurrence of each 1, 2, 3, 4, 5 and 6.",
      "Count the total number of times (frequency) 1 comes up in each group and denote it by a1, a2, a3,...., a10, respectively.",
      "Calculate the experimental probability of 1 appearing in each group as 3 10 1 2,,,......, 50 50 50 50 a a a a",
      "Calculate the experimental probability of 1 based on the data of 1st group, 1st two groups,....., all ten groups as 1 2 3 1 2 10 1 1 2...,,,..., 50 100 150 500 a a a a a a a a a + + + + + +, respectively.",
      "Similarly, calculate the expermental probability of 2 based on the data of 1st group, 1st two groups,......., all the ten groups as 1 50 b, 1 2 100 + b b, 1 2 3 150 + + b b b,..., 1 2 10... 500 + + + b b b, respectively.",
      "Proceed in the same way for getting experimental probabilities for 3, 4, 5 and 6."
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
          "q": "From a well-shuffled 52-card deck, what is the probability of drawing a red face card?",
          "a": "6 red face cards (J, Q, K of Hearts & Diamonds) / 52 = 3/26."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 31 (Experimental Probability (Cards/Coins)).",
        "a": "To compare experimental probability of drawing cards/coins from repeated group trials against theoretical probability (e.g., P(suit) = 13/52 = ¼)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Experimental Probability (Cards/Coins)'.",
        "a": "Demonstrates empirical convergence toward theoretical values in games, surveys, and genetics."
      },
      {
        "type": "short",
        "source": "end",
        "q": "From a well-shuffled 52-card deck, what is the probability of drawing a red face card?",
        "a": "6 red face cards (J, Q, K of Hearts & Diamonds) / 52 = 3/26."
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
      "unit": 3,
      "mathMode": "prob_dice2"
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
        "label": "Pen",
        "kind": "apparatus"
      },
      {
        "id": "mm10_32_1",
        "label": "Sheets of white paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "mc10_32_0",
        "text": "Prepare Pen",
        "requires": "mm10_32_0"
      },
      {
        "id": "mc10_32_1",
        "text": "Prepare Sheets of white paper",
        "requires": "mm10_32_1"
      }
    ],
    "procedure": [
      "Divide the students of the class in 10 groups I, II, III,..., X.",
      "Each group will toss a coin 100 times and will observe the occurrence of a head.",
      "Count the total number of times (frequency) a head comes up in each group and denote these by a1, a2,..., a10, respectively.",
      "Calculate the experimental probability of a head in each group as 10 1 2,,..., 100 100 100 a a a",
      "Calculate the experimental probabilities of a head based on the data of 1st group, 1st two groups,..., all ten groups as 1 100 a, 1 2 200 a a +, 1 2 3 300 a a a + +,..., 1 2 10... 1000 a a a + + +, respectively."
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
          "q": "What is the theoretical probability of rolling a sum of 7 with two fair dice?",
          "a": "6 favourable pairs {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} out of 36 = 6/36 = 1/6 ≈ 16.7%."
        }
      ]
    },
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "State the objective and mathematical principle verified in Activity 32 (Experimental Probability (Two Dice)).",
        "a": "To study experimental probability of sums when throwing two dice (sample space = 6 × 6 = 36 equally likely outcomes) and compare with theoretical fractions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Explain a real-life or chapter application of 'Experimental Probability (Two Dice)'.",
        "a": "Explains why sum = 7 (6/36 = 1/6) occurs most frequently in board games and probability distributions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the theoretical probability of rolling a sum of 7 with two fair dice?",
        "a": "6 favourable pairs {(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)} out of 36 = 6/36 = 1/6 ≈ 16.7%."
      }
    ]
  }
];
