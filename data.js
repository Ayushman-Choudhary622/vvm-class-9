window.EXPERIMENTS_9 = [
  {
    "id": 1,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Biology / Lab Skills",
    "book": "9c",
    "shortTitle": "Simple (Dissecting) Microscope",
    "title": "Parts of a Simple (Dissecting) Microscope",
    "aim": "To study the different parts of a simple (dissecting) microscope.",
    "simType": "microscope",
    "simConfig": {
      "mode": "simple",
      "specimens": [
        {
          "id": "leaf_part",
          "label": "Leaf Epidermis / Small Plant Part",
          "magnifications": [
            "5X",
            "10X",
            "20X"
          ],
          "defaultMag": "10X"
        },
        {
          "id": "insect_wing",
          "label": "Small Insect Wing (Whole Mount)",
          "magnifications": [
            "5X",
            "10X",
            "20X"
          ],
          "defaultMag": "10X"
        }
      ],
      "parts": [
        {
          "name": "Base",
          "desc": "Bifurcated, horse-shoe shaped metallic basal part supporting the weight of the microscope."
        },
        {
          "name": "Stand",
          "desc": "Short, hollow cylindrical rod fixed to the base. Holds the vertical limb and adjustment knob."
        },
        {
          "name": "Vertical limb",
          "desc": "Small cylindrical rod fitted into the stand; moves up and down via the adjustment knob."
        },
        {
          "name": "Adjustment knob",
          "desc": "Attached to the upper end of the stand; moves the vertical limb up and down for focusing."
        },
        {
          "name": "Folding arm",
          "desc": "Flat horizontal arm at the upper end of the vertical limb; swings sideways to align the lens."
        },
        {
          "name": "Stage",
          "desc": "Rectangular glass plate fitted with a pair of clips to hold the slide or object."
        },
        {
          "name": "Clip",
          "desc": "Pair of metallic clips on the upper surface of the stage to hold the slide firmly."
        },
        {
          "name": "Mirror",
          "desc": "Movable plano-concave mirror attached below the stage to reflect light onto the object."
        },
        {
          "name": "Lens (Eye piece)",
          "desc": "Simple convex magnifying lens (5X, 10X or 20X) mounted on the folding arm."
        }
      ]
    },
    "theory": [
      "The human eye cannot distinguish objects smaller than 0.1 mm. Hence cells, tissues, and minute organisms cannot be observed with the naked eye.",
      "Microscopes are optical instruments designed to produce magnified visuals of very small objects using lenses.",
      "A simple microscope (also called a dissecting microscope) uses a single convex lens system mounted on a metallic frame. The lens can be moved mechanically up, down, or sideways to obtain a magnified view — working on the same principle as a magnifying lens used by a watch repairer."
    ],
    "formulas": [
      {
        "label": "Naked Eye Limit",
        "expr": "≈ 0.1 mm"
      },
      {
        "label": "Typical Magnification",
        "expr": "5X, 10X, or 20X (X = times magnified)"
      }
    ],
    "materials": [
      {
        "id": "simple_scope",
        "label": "Simple (dissecting) microscope",
        "kind": "apparatus"
      },
      {
        "id": "perm_slides",
        "label": "Permanent slides (plant/animal)",
        "kind": "specimen"
      },
      {
        "id": "plant_insect",
        "label": "Plant parts / small insect",
        "kind": "specimen"
      },
      {
        "id": "glass_slide",
        "label": "Clean glass slide",
        "kind": "apparatus"
      },
      {
        "id": "forceps",
        "label": "Forceps",
        "kind": "apparatus"
      },
      {
        "id": "needle",
        "label": "Dissecting needle",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place the simple (dissecting) microscope upright on the table",
        "requires": "simple_scope"
      },
      {
        "id": "c2",
        "text": "Keep a clean glass slide ready with stage clips",
        "requires": "glass_slide"
      },
      {
        "id": "c3",
        "text": "Arrange permanent slides of plant/animal materials",
        "requires": "perm_slides"
      },
      {
        "id": "c4",
        "text": "Place plant part or small insect specimen on tray",
        "requires": "plant_insect"
      },
      {
        "id": "c5",
        "text": "Keep forceps ready to handle delicate specimens",
        "requires": "forceps"
      },
      {
        "id": "c6",
        "text": "Keep dissecting needle ready for positioning",
        "requires": "needle"
      }
    ],
    "procedure": [
      "Clean the stage, lens, and mirror with a soft dry cloth or tissue paper.",
      "Place a permanent slide or a slide with an object mounted on it onto the glass stage under the clips.",
      "Adjust the plano-concave mirror below the stage to reflect maximum light onto the object.",
      "Swing the folding arm to align the convex lens directly over the object.",
      "Rotate the adjustment knob smoothly to bring the object into clear, sharp focus, then inspect and capture an image."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured magnified view from the simple (dissecting) microscope",
      "qualitative": [
        {
          "id": "q1",
          "label": "Type of lens system",
          "options": [
            "Single convex lens",
            "Two-lens compound system",
            "Concave mirror only"
          ],
          "answer": "Single convex lens"
        },
        {
          "id": "q2",
          "label": "Shape of metallic base",
          "options": [
            "Horse-shoe shaped (bifurcated)",
            "Circular disc",
            "Triangular"
          ],
          "answer": "Horse-shoe shaped (bifurcated)"
        },
        {
          "id": "q3",
          "label": "Type of mirror fitted",
          "options": [
            "Plano-concave mirror",
            "Convex mirror only",
            "Plane mirror only"
          ],
          "answer": "Plano-concave mirror"
        },
        {
          "id": "q4",
          "label": "Movement of folding arm",
          "options": [
            "Sideways (horizontal)",
            "Only vertical",
            "Fixed"
          ],
          "answer": "Sideways (horizontal)"
        }
      ],
      "numeric": [
        {
          "id": "mag",
          "label": "Magnification of lens used (X)",
          "unit": "X",
          "placeholder": "e.g. 10",
          "sample": 10
        }
      ],
      "calculations": []
    },
    "results": [
      "A simple (dissecting) microscope consists of 6 primary functional parts: Base, Stand (with vertical limb and adjustment knob), Folding arm, Stage (with clips), Plano-concave Mirror, and a simple convex Lens (5X, 10X, or 20X).",
      "It produces a clear magnified image of whole mounts of small organisms, plant parts, and small insects using a single convex lens."
    ],
    "precautions": [
      "Keep the microscope in its box after use.",
      "Clean the lens and mirror with lens cleaning solution and always wipe with a piece of silk cloth.",
      "Always carry the microscope in an upright position using both hands.",
      "Clean the stage properly before placing the slide.",
      "Prevent the microscope lens from coming in contact with the slide or object."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "A dissecting microscope is used to observe whole mounts of small organisms, parts of plants or animals, and for dissecting small organisms.",
      "Acquaint students with microscope handling precautions before they use it.",
      "Mount a suitable material on a slide and demonstrate focusing to students."
    ],
    "applications": [
      "Dissection of small flowers, plant parts, and insects.",
      "Observing whole mounts of small biological specimens at 5X–20X magnification."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What is the magnification of the simple microscope you have used?",
        "a": "Depending on the fitted convex eye piece lens, a simple (dissecting) microscope typically magnifies 5X, 10X, or 20X (5, 10, or 20 times)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is a simple microscope also called a dissecting microscope?",
        "a": "Because it provides a wide, erect magnified view with enough working space under the lens to hold instruments and dissect small organisms, flowers, or plant/animal parts."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which type of mirror is fitted in the simple microscope? What is its function?",
        "a": "A movable plano-concave mirror is fitted below the stage. Its function is to reflect and direct light upward onto the specimen on the stage."
      }
    ],
    "examGuide": {
      "topics": [
        "Resolving power of human eye (0.1 mm)",
        "Single convex lens optics (virtual, erect, magnified image)",
        "Plano-concave mirror lighting"
      ],
      "extraFormulas": [
        {
          "label": "Simple Microscope Magnification",
          "expr": "M = 1 + D/f  (image at D = 25 cm)  |  M = D/f (relaxed eye)"
        }
      ],
      "deepNotes": [
        "The simple microscope uses a single convex lens of short focal length (f). Placing the object within f (between pole and focus) creates a VIRTUAL, ERECT, and MAGNIFIED image — that is why dissecting small flowers or insects is easy (directions are NOT inverted!).",
        "Resolving power (ability to see two close points separately) of the naked eye is ≈ 0.1 mm (100 μm). A magnifying glass cannot increase wavelength-limited resolution much — it mainly increases the visual angle subtended at the eye."
      ],
      "traps": [
        "Do NOT confuse 'erect image' (simple microscope) with 'inverted image' (compound microscope).",
        "Always use the plane mirror side for natural daylight and the concave side for dim artificial lamp light."
      ],
      "viva": [
        {
          "q": "If a simple lens has focal length f = 5 cm, what is its maximum magnification at D = 25 cm?",
          "a": "M = 1 + D/f = 1 + 25/5 = 6X."
        },
        {
          "q": "Why is the minimum distance of distinct vision D = 25 cm for a healthy human eye?",
          "a": "At closer distances the eye lens cannot curve steeply enough to focus comfortably without severe strain."
        }
      ]
    }
  },
  {
    "id": 2,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Biology / Lab Skills",
    "book": "9c",
    "shortTitle": "Compound Microscope",
    "title": "Parts of a Compound Microscope",
    "aim": "To study the different parts of a compound microscope.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "onion_perm",
          "label": "Permanent Slide: Onion Peel",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "muscle_perm",
          "label": "Permanent Slide: Striated Muscle",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ],
      "parts": [
        {
          "name": "Base",
          "desc": "Bifurcated metallic basal part that supports the entire weight of the microscope."
        },
        {
          "name": "Arm",
          "desc": "Curved support holding the body tube, adjustment knobs, stage, and mirror; attached to base by inclination joint."
        },
        {
          "name": "Body tube",
          "desc": "Hollow tube with eye piece at the top and movable revolving nose piece at the bottom."
        },
        {
          "name": "Revolving nose piece",
          "desc": "Circular movable metallic ring carrying objective lenses (10X low power and 40X high power)."
        },
        {
          "name": "Objective lenses",
          "desc": "Screwed beneath the nose piece — usually 10X (low power) and 40X (high power)."
        },
        {
          "name": "Eye piece",
          "desc": "Removable convex lens at the upper end of the body tube (usually 10X or 15X)."
        },
        {
          "name": "Stage",
          "desc": "Rectangular platform with a central hole allowing light to pass through, plus two clips to hold the slide firmly."
        },
        {
          "name": "Iris diaphragm",
          "desc": "Located below the stage; regulates the intensity of light illuminating the slide."
        },
        {
          "name": "Coarse adjustment knob",
          "desc": "Moves the body tube rapidly up and down for initial focusing (use ONLY in low power)."
        },
        {
          "name": "Fine adjustment knob",
          "desc": "Moves the body tube very slowly for sharp fine focusing, essential under high power."
        },
        {
          "name": "Mirror",
          "desc": "Adjustable plano-concave mirror below the stage: plane for daylight, concave for artificial light."
        }
      ]
    },
    "theory": [
      "A compound microscope uses a combination of two sets of lenses: the objective lens (near the object) and the eye piece lens (near the eye).",
      "It delivers much higher magnification than a simple microscope. Total magnification is the product of the eye piece magnification and the objective lens magnification."
    ],
    "formulas": [
      {
        "label": "Total Magnification",
        "expr": "M = M(eye piece) × M(objective)"
      },
      {
        "label": "Example (10X × 40X)",
        "expr": "M = 10 × 40 = 400X"
      }
    ],
    "materials": [
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      },
      {
        "id": "perm_slides",
        "label": "Permanent slides",
        "kind": "specimen"
      },
      {
        "id": "silk_cloth",
        "label": "Soft dry silk / tissue cloth",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place compound microscope upright, arm facing you, 15 cm from table edge",
        "requires": "comp_scope"
      },
      {
        "id": "c2",
        "text": "Keep soft dry silk cloth ready to clean lenses and mirror",
        "requires": "silk_cloth"
      },
      {
        "id": "c3",
        "text": "Place permanent slide ready to mount on stage",
        "requires": "perm_slides"
      }
    ],
    "procedure": [
      "Place the microscope safely on the working table with the arm facing yourself (about 15 cm away from the edge).",
      "Clean the eye piece, objectives, and mirror with a soft, dry silk cloth.",
      "Rotate the revolving nose-piece slowly until the low power objective (10X) clicks in line with the body tube.",
      "Adjust the iris diaphragm to allow optimum light onto the stage.",
      "Look through the eye piece and tilt/turn the mirror toward the light source (never direct sunlight) until the field appears bright.",
      "Place the permanent slide on the stage under the clips and center the object over the stage hole.",
      "Use the coarse adjustment knob to bring the image into view, then sharpen it with the fine adjustment knob.",
      "For high power (40X), rotate the nose-piece to the high power objective and focus ONLY with the fine adjustment knob."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured high-magnification field view from the compound microscope",
      "qualitative": [
        {
          "id": "q1",
          "label": "Part supporting weight of microscope",
          "options": [
            "Base",
            "Arm",
            "Stage",
            "Body tube"
          ],
          "answer": "Base"
        },
        {
          "id": "q2",
          "label": "Part carrying objective lenses",
          "options": [
            "Revolving nose piece",
            "Diaphragm",
            "Stage",
            "Arm"
          ],
          "answer": "Revolving nose piece"
        },
        {
          "id": "q3",
          "label": "Part regulating light intensity",
          "options": [
            "Iris diaphragm",
            "Mirror",
            "Coarse knob",
            "Clips"
          ],
          "answer": "Iris diaphragm"
        },
        {
          "id": "q4",
          "label": "Mirror side for natural daylight",
          "options": [
            "Plane mirror",
            "Concave mirror"
          ],
          "answer": "Plane mirror"
        }
      ],
      "numeric": [
        {
          "id": "eyepiece",
          "label": "Eye piece magnification",
          "unit": "X",
          "placeholder": "e.g. 10",
          "sample": 10
        },
        {
          "id": "objective",
          "label": "Objective magnification",
          "unit": "X",
          "placeholder": "10 or 40",
          "sample": 40
        }
      ],
      "calculations": [
        {
          "id": "totalM",
          "label": "Total Magnification (M = eye × obj)",
          "unit": "X",
          "formula": "eyepiece * objective"
        }
      ]
    },
    "results": [
      "A compound microscope magnifies microscopic specimens in two stages using an objective lens (10X / 40X) and an eye piece lens (10X / 15X).",
      "Total magnification M = {totalM}X (for the selected lens combination). Coarse adjustment is used only for low power; fine adjustment is essential for high power."
    ],
    "precautions": [
      "Carry the microscope upright holding the arm with one hand and supporting the base with the other.",
      "Place the microscope with its arm facing yourself.",
      "Do not tilt the microscope; keep it in an upright position.",
      "Never use the coarse adjustment knob under high power objective — the slide may break.",
      "Use tissue paper, clean silk, or muslin cloth for cleaning lenses and mirror.",
      "Keep the microscope about 15 cm away from the table edge to prevent accidental fall.",
      "Do not reflect direct sun-rays into the mirror. Use plane mirror for daylight and concave mirror for artificial light.",
      "After use, lower the body tube and return the microscope to its box."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Acquaint students with microscope handling precautions before use.",
      "Magnification is engraved on objectives and eye pieces. Generally eye piece is 10X or 15X and objectives are 10X and 40X or 45X.",
      "Total magnification M = eye piece magnification × objective magnification (e.g., 10 × 40 = 400)."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What will be the magnification of a microscope when 15X eye piece and 40X objective are used?",
        "a": "Total magnification M = 15 × 40 = 600X."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is it suggested not to reflect the sunlight directly into the body tube of the microscope?",
        "a": "Direct sunlight is extremely intense and can seriously damage the retina of the eye and overheat/damage delicate specimens or lenses."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the difference between a simple (dissecting) and compound microscope?",
        "a": "A simple microscope has only a single convex lens (magnification ~5X–20X) and produces an erect image. A compound microscope uses two lens systems (objective + eye piece) giving much higher magnification (100X–600X+) and an inverted image."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the function of an adjustment knob in a microscope?",
        "a": "Adjustment knobs move the body tube (or vertical limb) up and down to bring the specimen into sharp focus. Coarse adjustment brings rough focus rapidly; fine adjustment gives precise sharp focus."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Which of the following part supports the weight of microscope?",
        "options": [
          "(a) arm",
          "(b) stage",
          "(c) body tube",
          "(d) base"
        ],
        "correct": 3,
        "a": "(d) base — it is the heavy bifurcated metallic bottom part supporting the entire instrument."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Name the part of a microscope with which objective lenses are fitted?",
        "options": [
          "(a) nose piece",
          "(b) diaphragm",
          "(c) stage",
          "(d) arm"
        ],
        "correct": 0,
        "a": "(a) nose piece — objective lenses are screwed into grooves beneath the revolving nose piece."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "What holds the slide firmly on the stage of a microscope?",
        "options": [
          "(a) diaphragm",
          "(b) clips",
          "(c) nose piece",
          "(d) objective"
        ],
        "correct": 1,
        "a": "(b) clips — a pair of stage clips holds the slide in place."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Which of the following regulates the intensity of illumination in a compound microscope?",
        "options": [
          "(a) diaphragm",
          "(b) body tube",
          "(c) stage",
          "(d) mirror"
        ],
        "correct": 0,
        "a": "(a) diaphragm — the iris diaphragm below the stage adjusts the light intensity."
      }
    ],
    "examGuide": {
      "topics": [
        "Two-stage magnification (objective × eyepiece)",
        "Real vs virtual image stages",
        "Optical tube length & inversion",
        "Oil immersion / resolving limit"
      ],
      "extraFormulas": [
        {
          "label": "Compound Magnification",
          "expr": "M = M_obj × M_eye  |  M_obj ≈ L/f_o,  M_eye ≈ 1 + D/f_e"
        }
      ],
      "deepNotes": [
        "The objective lens (short f_o) forms a REAL, INVERTED, MAGNIFIED intermediate image inside the body tube. The eyepiece then acts like a simple magnifier on that image, forming a final VIRTUAL, INVERTED, highly magnified image.",
        "Because the image is inverted both top-to-bottom and left-to-right, moving the slide LEFT makes the image appear to move RIGHT, and moving UP makes it appear DOWN — a classic VVM/Olympiad question!",
        "Higher magnification reduces the Field of View (FOV) diameter and makes the image dimmer — that is why you must open the iris diaphragm slightly when switching from 10X to 40X."
      ],
      "traps": [
        "NEVER focus with the coarse knob under 40X high power — working distance is tiny and you will crack the slide or scratch the objective.",
        "Magnification is NOT additive (10+40≠50); it is ALWAYS multiplicative (10×40 = 400X)."
      ],
      "viva": [
        {
          "q": "You observe the letter 'b' under a compound microscope. How does it appear?",
          "a": "Rotated 180° — it appears as 'q'!"
        },
        {
          "q": "An object drifts toward the top-left of your eyepiece view. Which way must you push the slide to re-center it?",
          "a": "Toward the top-left (same direction it drifted in view) so the opposite inverted motion brings it back to center."
        }
      ]
    }
  },
  {
    "id": 3,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Physics / Materials",
    "book": "9c",
    "shortTitle": "Density of a Liquid",
    "title": "Determine Density of a Liquid (Other than Water)",
    "aim": "To determine the density of a liquid (other than water) by using a spring balance and a measuring cylinder.",
    "simType": "density_liquid",
    "simConfig": {
      "liquids": [
        {
          "id": "kerosene",
          "name": "Kerosene Oil",
          "density": 0.81,
          "color": "#f5e3a4"
        },
        {
          "id": "turpentine",
          "name": "Turpentine Oil",
          "density": 0.87,
          "color": "#e9f0c8"
        },
        {
          "id": "glycerine",
          "name": "Glycerine",
          "density": 1.26,
          "color": "#dff3fa"
        }
      ],
      "emptyCylinderMass": 92,
      "bagMass": 2,
      "springRange": "0 – 500 g",
      "springLC": 5,
      "cylRange": "0 – 100 mL",
      "cylLC": 1
    },
    "theory": [
      "The density (ρ) of a substance is defined as its mass per unit volume.",
      "To find a liquid's density experimentally, measure the mass M of a known volume V using a spring balance (subtracting the mass of the empty measuring cylinder and polythene bag) and compute the ratio M / V."
    ],
    "formulas": [
      {
        "label": "Density",
        "expr": "ρ = M / V"
      },
      {
        "label": "Unit Conversion",
        "expr": "1 g/mL = 1000 kg/m³  (1 kg/m³ = 0.001 g/mL)"
      },
      {
        "label": "Least Count",
        "expr": "LC = Value between 2 marked numbers ÷ No. of smaller divisions"
      }
    ],
    "materials": [
      {
        "id": "spring_bal",
        "label": "Spring balance (0–500 g)",
        "kind": "apparatus"
      },
      {
        "id": "meas_cyl",
        "label": "Measuring cylinder (100 mL)",
        "kind": "apparatus"
      },
      {
        "id": "poly_bag",
        "label": "Polythene bag",
        "kind": "apparatus"
      },
      {
        "id": "test_liquid",
        "label": "Given liquid (kerosene / turpentine oil)",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Hold spring balance (0–500 g) vertically; verify zero mark",
        "requires": "spring_bal"
      },
      {
        "id": "c2",
        "text": "Place dry measuring cylinder (100 mL) on horizontal surface",
        "requires": "meas_cyl"
      },
      {
        "id": "c3",
        "text": "Prepare polythene bag to suspend the cylinder",
        "requires": "poly_bag"
      },
      {
        "id": "c4",
        "text": "Keep given liquid (kerosene/turpentine oil) ready to pour",
        "requires": "test_liquid"
      }
    ],
    "procedure": [
      "Find the range and least count of the spring balance and the measuring cylinder.",
      "Hold the spring balance vertically and ensure its pointer rests at the zero mark.",
      "Place the empty dry measuring cylinder inside the polythene bag, suspend it from the spring balance, and note mass M₁.",
      "Place the measuring cylinder on a flat horizontal table and pour the given liquid into it. Read the lowest meniscus at eye level to record volume V.",
      "Place the liquid-filled cylinder back in the polythene bag, suspend from the spring balance, wait for the pointer to rest, and note mass M₂."
    ],
    "observations": {
      "captureImage": false,
      "numeric": [
        {
          "id": "sb_range",
          "label": "Range of spring balance (max)",
          "unit": "g",
          "placeholder": "500",
          "sample": 500
        },
        {
          "id": "sb_lc",
          "label": "Least count of spring balance",
          "unit": "g",
          "placeholder": "5",
          "sample": 5
        },
        {
          "id": "mc_range",
          "label": "Range of measuring cylinder (max)",
          "unit": "mL",
          "placeholder": "100",
          "sample": 100
        },
        {
          "id": "mc_lc",
          "label": "Least count of measuring cylinder",
          "unit": "mL",
          "placeholder": "1",
          "sample": 1
        },
        {
          "id": "m1",
          "label": "Mass of empty cylinder in bag (M₁)",
          "unit": "g",
          "placeholder": "e.g. 94",
          "sample": 94
        },
        {
          "id": "m2",
          "label": "Mass of cylinder + liquid in bag (M₂)",
          "unit": "g",
          "placeholder": "e.g. 142.6",
          "sample": 142.6
        },
        {
          "id": "vol",
          "label": "Volume of given liquid (V)",
          "unit": "mL",
          "placeholder": "e.g. 60",
          "sample": 60
        }
      ],
      "calculations": [
        {
          "id": "mass_liq",
          "label": "Mass of liquid (M = M₂ − M₁)",
          "unit": "g",
          "formula": "m2 - m1"
        },
        {
          "id": "rho_gm",
          "label": "Density (ρ = M / V)",
          "unit": "g/mL",
          "formula": "(m2 - m1) / vol"
        },
        {
          "id": "rho_kg",
          "label": "Density in SI units (ρ × 1000)",
          "unit": "kg/m³",
          "formula": "((m2 - m1) / vol) * 1000"
        }
      ],
      "qualitative": [
        {
          "id": "meniscus",
          "label": "Meniscus reading position",
          "options": [
            "Lowest meniscus at eye level",
            "Upper edge from above",
            "Midpoint from below"
          ],
          "answer": "Lowest meniscus at eye level"
        }
      ]
    },
    "results": [
      "The density of the given liquid is {rho_gm} g/mL, i.e. {rho_kg} kg/m³.",
      "Reference standard densities (at room temperature): Kerosene ≈ 810 kg/m³, Turpentine oil ≈ 870 kg/m³, Glycerine ≈ 1260 kg/m³. Compare your observed density with the standard value."
    ],
    "precautions": [
      "The measuring cylinder must be clean and dry.",
      "Place the measuring cylinder on a horizontal surface while measuring volume.",
      "Keep the line of sight at the same horizontal level as the lowest meniscus.",
      "Ensure there are no air bubbles in the liquid while measuring volume.",
      "Hold the spring balance vertically during measurement.",
      "Ensure the spring balance pointer is at the zero mark before use.",
      "Note spring balance readings only after the pointer comes to rest."
    ],
    "sourcesOfError": [
      "Graduations on the measuring cylinder and spring balance may not be evenly spaced.",
      "A spring balance actually measures weight (force), calibrated using the value of acceleration due to gravity (g) at its place of manufacture. Using it where g differs introduces a small error in mass."
    ],
    "teacherNotes": [],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "A spring balance calibrated in newton reads 19.6 N. What will be its mass in grams at your place?",
        "a": "Since W = m × g and g = 9.8 m/s², m = 19.6 / 9.8 = 2 kg = 2000 g."
      },
      {
        "type": "short",
        "source": "end",
        "q": "You are given two measuring cylinders of least count 1.0 mL and 2.5 mL, respectively. Which one will you prefer to determine the density more accurately?",
        "a": "The cylinder with least count 1.0 mL, because a smaller least count provides greater precision and reduces measurement uncertainty."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Write two precautions that you will observe while measuring the volume of a liquid with the help of a measuring cylinder.",
        "a": "(1) Place the cylinder on a flat horizontal surface. (2) Keep your line of sight horizontally level with the bottom of the meniscus, ensuring no air bubbles are present."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Two bottles of equal volume are filled with glycerine and water respectively. Which bottle will be heavier? Give reason.",
        "a": "The bottle filled with glycerine will be heavier because glycerine has a higher density (~1.26 g/mL) than water (~1.0 g/mL), so equal volume has greater mass."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is the density of water at 80 °C less than its density at 30 °C?",
        "a": "On heating from 30 °C to 80 °C, water expands (its volume increases) while its mass stays constant. Since ρ = M/V, density decreases."
      }
    ],
    "examGuide": {
      "topics": [
        "Specific gravity (relative density)",
        "Least count & zero error",
        "Weight vs mass calibration (g variation)",
        "Parallax error at meniscus"
      ],
      "extraFormulas": [
        {
          "label": "Relative Density (no unit)",
          "expr": "RD = ρ_substance / ρ_water(4°C) = M_liquid / M_equal volume water"
        },
        {
          "label": "Zero Error Correction",
          "expr": "True Reading = Observed Reading − Zero Error"
        }
      ],
      "deepNotes": [
        "Relative Density (Specific Gravity) is dimensionless (pure ratio with NO units). If kerosene has ρ = 810 kg/m³ = 0.81 g/mL, its RD is 0.81.",
        "Convex vs Concave Meniscus: Water/kerosene wet glass → CONCAVE meniscus → read the LOWER meniscus. Mercury does NOT wet glass → CONVEX meniscus → read the UPPER meniscus!",
        "Water behaves anomalously between 0 °C and 4 °C: it contracts when warmed from 0 °C to 4 °C (maximum density 1000 kg/m³ at 4 °C), then expands above 4 °C."
      ],
      "traps": [
        "A spring balance measures FORCE (mg), not mass! At the poles g is slightly higher than at the equator, and on the Moon g is 1/6th of Earth's.",
        "1 g/cm³ = 1 g/mL = 1000 kg/m³ (students often forget the factor of 1000!)."
      ],
      "viva": [
        {
          "q": "If a spring balance reads 200 g on Earth, what mass will a beam balance and a spring balance read on the Moon?",
          "a": "Beam balance compares masses so it STILL reads 200 g. Spring balance depends on g so it reads ≈ 200/6 ≈ 33.3 g."
        }
      ]
    }
  },
  {
    "id": 4,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Physics / Materials",
    "book": "9c",
    "shortTitle": "Density of a Solid",
    "title": "Determine Density of a Non-Porous Solid",
    "aim": "To determine the density of a non-porous solid (insoluble and denser than water) by using a spring balance and a measuring cylinder.",
    "simType": "density_solid",
    "simConfig": {
      "solids": [
        {
          "id": "brass",
          "name": "Brass Cylinder",
          "mass": 168,
          "density": 8.4,
          "color": "#d4a64a"
        },
        {
          "id": "iron",
          "name": "Iron Block",
          "mass": 156,
          "density": 7.8,
          "color": "#64748b"
        },
        {
          "id": "aluminium",
          "name": "Aluminium Piece",
          "mass": 81,
          "density": 2.7,
          "color": "#cbd5e1"
        }
      ],
      "springRange": "0 – 500 g",
      "springLC": 5,
      "cylRange": "0 – 100 mL",
      "cylLC": 1
    },
    "theory": [
      "The density (ρ) of a solid is its mass per unit volume.",
      "For an insoluble, non-porous solid denser than water, mass M is measured using a spring balance, and volume V is determined by water displacement: V = V₂ − V₁."
    ],
    "formulas": [
      {
        "label": "Density",
        "expr": "ρ = M / V"
      },
      {
        "label": "Displaced Volume",
        "expr": "V = V₂ − V₁"
      },
      {
        "label": "Unit Conversion",
        "expr": "1 g/mL = 1000 kg/m³"
      }
    ],
    "materials": [
      {
        "id": "spring_bal",
        "label": "Spring balance (0–500 g)",
        "kind": "apparatus"
      },
      {
        "id": "meas_cyl",
        "label": "Measuring cylinder (100 / 200 mL)",
        "kind": "apparatus"
      },
      {
        "id": "thread",
        "label": "Piece of thread",
        "kind": "apparatus"
      },
      {
        "id": "water",
        "label": "Water",
        "kind": "chemical"
      },
      {
        "id": "solid",
        "label": "Small non-porous solid piece",
        "kind": "specimen"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Check spring balance range, least count & zero mark vertically",
        "requires": "spring_bal"
      },
      {
        "id": "c2",
        "text": "Place dry measuring cylinder on flat horizontal table",
        "requires": "meas_cyl"
      },
      {
        "id": "c3",
        "text": "Keep thread ready to tie and suspend solid",
        "requires": "thread"
      },
      {
        "id": "c4",
        "text": "Keep water ready to fill cylinder half-way",
        "requires": "water"
      },
      {
        "id": "c5",
        "text": "Place dry non-porous metallic solid on workbench",
        "requires": "solid"
      }
    ],
    "procedure": [
      "Find the range and least count of the spring balance and the measuring cylinder.",
      "Tie the solid with a thread, suspend it from the spring balance vertically, and record mass M.",
      "Place the measuring cylinder on a flat table, fill it about half-way with water, and record the initial lowest meniscus reading V₁.",
      "Lower the tied solid slowly until fully immersed in water without touching the walls. Note the final meniscus reading V₂.",
      "Remove the solid, wipe it dry, and repeat for 3 different initial water levels V₁ to obtain mean volume V."
    ],
    "observations": {
      "numeric": [
        {
          "id": "mass",
          "label": "Mass of the solid (M)",
          "unit": "g",
          "placeholder": "e.g. 168",
          "sample": 168
        },
        {
          "id": "v1_1",
          "label": "Trial 1: Initial volume V₁",
          "unit": "mL",
          "placeholder": "50",
          "sample": 50
        },
        {
          "id": "v2_1",
          "label": "Trial 1: Final volume V₂",
          "unit": "mL",
          "placeholder": "70",
          "sample": 70
        },
        {
          "id": "v1_2",
          "label": "Trial 2: Initial volume V₁",
          "unit": "mL",
          "placeholder": "60",
          "sample": 60
        },
        {
          "id": "v2_2",
          "label": "Trial 2: Final volume V₂",
          "unit": "mL",
          "placeholder": "80",
          "sample": 80
        },
        {
          "id": "v1_3",
          "label": "Trial 3: Initial volume V₁",
          "unit": "mL",
          "placeholder": "70",
          "sample": 70
        },
        {
          "id": "v2_3",
          "label": "Trial 3: Final volume V₂",
          "unit": "mL",
          "placeholder": "90",
          "sample": 90
        }
      ],
      "calculations": [
        {
          "id": "v_mean",
          "label": "Mean volume of solid V = avg(V₂ − V₁)",
          "unit": "mL",
          "formula": "((v2_1-v1_1)+(v2_2-v1_2)+(v2_3-v1_3))/3"
        },
        {
          "id": "rho_gm",
          "label": "Density (ρ = M / V)",
          "unit": "g/mL",
          "formula": "mass / (((v2_1-v1_1)+(v2_2-v1_2)+(v2_3-v1_3))/3)"
        },
        {
          "id": "rho_kg",
          "label": "Density in SI units",
          "unit": "kg/m³",
          "formula": "(mass / (((v2_1-v1_1)+(v2_2-v1_2)+(v2_3-v1_3))/3)) * 1000"
        }
      ],
      "qualitative": [
        {
          "id": "water_level",
          "label": "Effect on water level upon immersing solid",
          "options": [
            "Rises by volume equal to solid",
            "Remains unchanged",
            "Falls"
          ],
          "answer": "Rises by volume equal to solid"
        }
      ]
    },
    "results": [
      "The density (ρ) of the given solid is {rho_gm} g/mL = {rho_kg} kg/m³.",
      "Reference standard densities: Aluminium ≈ 2700 kg/m³, Iron ≈ 7800 kg/m³, Brass ≈ 8400 kg/m³, Copper ≈ 8900 kg/m³."
    ],
    "precautions": [
      "The measuring cylinder must be dry and clean.",
      "Place the cylinder on a horizontal surface while reading the meniscus.",
      "Keep line of sight horizontally level with the lowest meniscus.",
      "Ensure there are no air bubbles in the liquid.",
      "Hold the spring balance vertically and check the zero mark before use.",
      "Note readings only when the spring balance pointer comes to rest.",
      "Wipe the solid piece with a dry cloth before repeating the activity."
    ],
    "sourcesOfError": [
      "Graduations on the measuring cylinder and spring balance may not be uniformly spaced.",
      "A spring balance measures weight calibrated at its manufacturing location's g; different local g creates a small error in mass."
    ],
    "teacherNotes": [
      "This method suits small solid objects; for larger solids use an overflow can.",
      "Use only non-porous, water-insoluble solids (metallic solids recommended). Even minor porosity introduces volume error.",
      "The solid's density must exceed water's so it sinks. For lighter solids, attach a sinker.",
      "Students should ideally complete Experiment 3 first to become familiar with the spring balance."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: What happens to the level of water in the measuring cylinder when the solid is completely immersed?",
        "a": "The water level rises. The rise in volume (V₂ − V₁) equals the volume of the immersed solid."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Can you determine the density of a porous solid by using a spring balance and a measuring cylinder? Give reasons.",
        "a": "No, a porous solid absorbs water when immersed, so it displaces less water than its true volume and increases in apparent wet mass, giving inaccurate density."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How does the presence of an air bubble in the liquid affect the measured volume of the solid?",
        "a": "An air bubble occupies extra space, increasing the apparent water level (V₂) and causing the calculated volume V to be overestimated (and density underestimated)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Density of sealing wax is 1.8 g/cm³. Express it in kg/m³.",
        "a": "1.8 g/cm³ = 1.8 × 1000 = 1800 kg/m³."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A metal cylinder is melted and cast into the shape of a cube. What happens to its density? Give reasons.",
        "a": "Its density remains unchanged because density is an intrinsic property of the material; both mass and volume remain the same when only shape changes."
      },
      {
        "type": "short",
        "source": "end",
        "q": "At which temperature is the density of water maximum?",
        "a": "4 °C (approximately 1000 kg/m³ or 1 g/mL)."
      }
    ],
    "examGuide": {
      "topics": [
        "Water displacement method",
        "Regular vs irregular solids",
        "Sinker method for floating solids",
        "Error from bubbles & porosity"
      ],
      "extraFormulas": [
        {
          "label": "Sinker Method (floating solid)",
          "expr": "V_solid = V_(solid+sinker) − V_sinker"
        }
      ],
      "deepNotes": [
        "If the solid floats (ρ < ρ_water, e.g., cork or wax), attach a heavy metallic sinker: measure water level with sinker alone (V₁), then with sinker + floating solid submerged (V₂). Volume of solid = V₂ − V₁.",
        "For a porous solid (like chalk/sponge), coating it thinly with melted wax prevents water absorption (remember to subtract wax volume if precision matters), or use a liquid that doesn't enter pores."
      ],
      "traps": [
        "Trapped air bubbles cling to the solid → V₂ reads TOO HIGH → calculated density M/V comes out TOO LOW.",
        "If the solid touches the bottom? Actually sinking on the bottom is fine for volume displacement, as long as you do NOT read the spring balance weight while resting on the bottom!"
      ],
      "viva": [
        {
          "q": "A solid cube of side 2 cm weighs 21.6 g. Is it aluminium (2.7 g/cm³) or iron (7.8 g/cm³)?",
          "a": "V = 2³ = 8 cm³. ρ = 21.6 / 8 = 2.7 g/cm³ → Aluminium!"
        }
      ]
    }
  },
  {
    "id": 5,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Compressibility of Gases vs Liquids",
    "title": "Compressibility of Gases and Liquids",
    "aim": "To show that gases are readily compressible and liquids are not.",
    "simType": "gas_syringe",
    "simConfig": {
      "materials": [
        {
          "id": "air",
          "label": "Air (Gas)",
          "initial": 40,
          "minCompressed": 11,
          "color": "#dbeafe",
          "isGas": true
        },
        {
          "id": "water",
          "label": "Water (Liquid)",
          "initial": 40,
          "minCompressed": 39.5,
          "color": "#bae6fd",
          "isGas": false
        },
        {
          "id": "oil",
          "label": "Mustard Oil (Liquid)",
          "initial": 40,
          "minCompressed": 39.5,
          "color": "#fde68a",
          "isGas": false
        },
        {
          "id": "juice",
          "label": "Fruit Juice (Liquid)",
          "initial": 40,
          "minCompressed": 39.5,
          "color": "#fed7aa",
          "isGas": false
        }
      ]
    },
    "theory": [
      "The density of gases changes considerably with pressure, whereas the density of liquids hardly changes.",
      "This is because gas particles have very large vacant inter-particle spaces between them, allowing them to be pushed closer together easily. Liquid particles are already closely packed, making liquids virtually incompressible."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "syringe",
        "label": "Plastic syringe (25–50 mL, no needle)",
        "kind": "apparatus"
      },
      {
        "id": "rubber_cork",
        "label": "Cloth / rubber cork plug",
        "kind": "apparatus"
      },
      {
        "id": "water",
        "label": "Water",
        "kind": "chemical"
      },
      {
        "id": "oil",
        "label": "Mustard oil / kerosene",
        "kind": "chemical"
      },
      {
        "id": "juice",
        "label": "Fruit juice",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Hold plastic syringe (without needle) securely",
        "requires": "syringe"
      },
      {
        "id": "c2",
        "text": "Keep rubber cork / cloth plug ready to seal the nozzle",
        "requires": "rubber_cork"
      },
      {
        "id": "c3",
        "text": "Keep water ready for liquid compression test",
        "requires": "water"
      },
      {
        "id": "c4",
        "text": "Keep mustard oil / kerosene sample ready",
        "requires": "oil"
      },
      {
        "id": "c5",
        "text": "Keep fruit juice sample ready",
        "requires": "juice"
      }
    ],
    "procedure": [
      "Insert the piston into the empty syringe cylinder (containing air) to a mark (e.g., 40 mL). Note initial reading.",
      "Plug the outlet nozzle tightly with a rubber cork / cloth and push the piston firmly inward. Observe how far it moves until resistance stops it; record final reading.",
      "Remove the piston and unplug the nozzle. Fill the syringe with water, expel any air bubbles completely, and record initial reading.",
      "Plug the nozzle tightly again and apply force to push the piston. Record the final reading.",
      "Repeat with mustard oil (and fruit juice) and compare the change in volume."
    ],
    "observations": {
      "numeric": [
        {
          "id": "air_i",
          "label": "Air — Initial reading",
          "unit": "mL",
          "placeholder": "40",
          "sample": 40
        },
        {
          "id": "air_f",
          "label": "Air — Final compressed reading",
          "unit": "mL",
          "placeholder": "12",
          "sample": 12
        },
        {
          "id": "wat_i",
          "label": "Water — Initial reading",
          "unit": "mL",
          "placeholder": "40",
          "sample": 40
        },
        {
          "id": "wat_f",
          "label": "Water — Final reading",
          "unit": "mL",
          "placeholder": "39.5",
          "sample": 39.5
        },
        {
          "id": "oil_i",
          "label": "Oil — Initial reading",
          "unit": "mL",
          "placeholder": "40",
          "sample": 40
        },
        {
          "id": "oil_f",
          "label": "Oil — Final reading",
          "unit": "mL",
          "placeholder": "39.5",
          "sample": 39.5
        }
      ],
      "calculations": [
        {
          "id": "air_d",
          "label": "Air volume change (ΔV)",
          "unit": "mL",
          "formula": "air_i - air_f"
        },
        {
          "id": "wat_d",
          "label": "Water volume change (ΔV)",
          "unit": "mL",
          "formula": "wat_i - wat_f"
        },
        {
          "id": "oil_d",
          "label": "Oil volume change (ΔV)",
          "unit": "mL",
          "formula": "oil_i - oil_f"
        }
      ],
      "qualitative": [
        {
          "id": "comp_air",
          "label": "Compressibility of Air (Gas)",
          "options": [
            "Readily compressible",
            "Almost incompressible"
          ],
          "answer": "Readily compressible"
        },
        {
          "id": "comp_liq",
          "label": "Compressibility of Liquids (Water/Oil/Juice)",
          "options": [
            "Readily compressible",
            "Virtually incompressible"
          ],
          "answer": "Virtually incompressible"
        }
      ]
    },
    "results": [
      "Gases (air) are readily compressible — the piston moves significantly inward (ΔV = {air_d} mL). Liquids (water, oil, juice) are virtually incompressible (ΔV ≈ {wat_d} mL).",
      "This demonstrates that gases have much larger vacant inter-particle spaces between their constituent particles than liquids."
    ],
    "precautions": [
      "Use a cloth or cork to safely and tightly plug the nozzle of the syringe.",
      "The piston must fit tightly inside the cylinder to avoid leaking air or liquid.",
      "Never use the syringe needle as it may cause injury."
    ],
    "sourcesOfError": [
      "Tiny air bubbles trapped inside liquid samples can falsely appear as compression.",
      "Loose piston seals allow air or liquid leakage under pressure."
    ],
    "teacherNotes": [],
    "applications": [
      "LPG (cooking gas) and CNG (vehicle fuel) are compressed into cylinders because gases are highly compressible.",
      "Hydraulic brakes use nearly incompressible liquids to transmit pressure reliably."
    ],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: When pushing the piston with air inside, are you able to compress it? Does it stop after some attempts?",
        "a": "Yes, initially the piston moves inward easily. After some compression, the pressure inside rises sharply and stops the piston from moving further."
      },
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: What do you observe when pushing the piston with water inside? Does water compress?",
        "a": "The piston barely moves at all — water does not compress noticeably."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What do you conclude about the inter-particle space in case of liquids and gases?",
        "a": "Gases have very large vacant spaces between their particles, whereas liquids have much smaller inter-particle spaces."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Was it easy to compress gas (air)? What happened when you released pressure on the piston?",
        "a": "Yes, it was easy to compress air initially. When pressure was released, the compressed air pushed the piston back out to its original position."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is present between the particles of air?",
        "a": "Empty (vacant) space."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Where do you come across the phenomenon of compressibility of gases and liquids in daily life?",
        "a": "Compressed gases: LPG cylinders, CNG tanks, bicycle/car tyres, oxygen cylinders, aerosols. Incompressible liquids: hydraulic jacks, hydraulic car brakes, and syringes pushing fluid."
      }
    ],
    "examGuide": {
      "topics": [
        "Boyle's Law (P₁V₁ = P₂V₂)",
        "Bulk modulus / compressibility factor",
        "Kinetic molecular theory",
        "Intermolecular spacing"
      ],
      "extraFormulas": [
        {
          "label": "Boyle's Law (constant T)",
          "expr": "P₁V₁ = P₂V₂  →  PV = constant"
        },
        {
          "label": "Compressibility (β)",
          "expr": "β = −(1/V)(ΔV/ΔP)  (Gases ≫ Liquids > Solids)"
        }
      ],
      "deepNotes": [
        "When you halve the volume of air inside the syringe (40 mL → 20 mL) at constant temperature, the pressure inside DOUBLES (Boyle's Law: P ∝ 1/V) — that is why the piston feels exponentially harder to push the farther in you go!",
        "Rapid compression also heats the gas slightly (adiabatic compression — just like a bicycle pump getting warm!)."
      ],
      "traps": [
        "Liquids are NOT 100% incompressible in reality — they are just ~10,000 times less compressible than gases (tiny compressibility measurable under huge pressures)."
      ],
      "viva": [
        {
          "q": "If air in a syringe starts at 1 atm and 40 mL, what pressure is needed to compress it isothermally to 10 mL?",
          "a": "P₂ = P₁V₁/V₂ = (1 × 40)/10 = 4 atm."
        }
      ]
    }
  },
  {
    "id": 6,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Sublimation on Heating",
    "title": "Changes in State of Sublimate Solids on Heating",
    "aim": "To study the changes in state of sublimate solids on heating.",
    "simType": "sublimation",
    "simConfig": {
      "solids": [
        {
          "id": "nh4cl",
          "label": "Ammonium chloride (NH₄Cl)",
          "sublimesAt": 338,
          "vaporColor": "#f1f5f9",
          "crystalColor": "#ffffff"
        },
        {
          "id": "camphor",
          "label": "Camphor",
          "sublimesAt": 204,
          "vaporColor": "#e2e8f0",
          "crystalColor": "#fefce8"
        },
        {
          "id": "iodine",
          "label": "Iodine",
          "sublimesAt": 114,
          "vaporColor": "#a855f7",
          "crystalColor": "#581c87"
        },
        {
          "id": "naphthalene",
          "label": "Naphthalene",
          "sublimesAt": 218,
          "vaporColor": "#e0e7ff",
          "crystalColor": "#f8fafc"
        }
      ]
    },
    "theory": [
      "The direct change of state from solid to gas (vapour) on heating — without passing through the liquid state — or vice-versa on cooling, is called sublimation."
    ],
    "formulas": [
      {
        "label": "Sublimation Equilibrium",
        "expr": "Solid  ⇌ (heat / cool)  Vapour (Gas)"
      }
    ],
    "materials": [
      {
        "id": "nh4cl",
        "label": "Ammonium chloride / camphor / naphthalene / iodine",
        "kind": "chemical"
      },
      {
        "id": "china_dish",
        "label": "China dish",
        "kind": "apparatus"
      },
      {
        "id": "funnel",
        "label": "Inverted glass funnel",
        "kind": "apparatus"
      },
      {
        "id": "cotton",
        "label": "Cotton plug (& wet cotton)",
        "kind": "apparatus"
      },
      {
        "id": "tripod",
        "label": "Tripod stand + wire gauze",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Burner",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place tripod stand with wire gauze over burner",
        "requires": "tripod"
      },
      {
        "id": "c2",
        "text": "Position burner beneath the tripod stand",
        "requires": "burner"
      },
      {
        "id": "c3",
        "text": "Place china dish on wire gauze",
        "requires": "china_dish"
      },
      {
        "id": "c4",
        "text": "Add powdered sublimable solid into china dish",
        "requires": "nh4cl"
      },
      {
        "id": "c5",
        "text": "Invert funnel over the china dish",
        "requires": "funnel"
      },
      {
        "id": "c6",
        "text": "Plug funnel stem with cotton and cool outside with wet cotton",
        "requires": "cotton"
      }
    ],
    "procedure": [
      "Place the powdered sublimable solid (ammonium chloride) in the china dish.",
      "Invert a glass funnel of comparable mouth size over the china dish.",
      "Insert a cotton plug securely into the stem of the funnel to prevent vapours from escaping.",
      "Place the china dish on the wire gauze over the tripod stand and cover the outer funnel wall with wet cotton for faster cooling.",
      "Heat the china dish slowly with the burner and observe vapours rising and depositing directly as solid crystals on the cooler inner walls of the funnel."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "liquid_seen",
          "label": "Was any liquid phase seen inside the china dish?",
          "options": [
            "No — direct solid to vapour",
            "Yes — melted first"
          ],
          "answer": "No — direct solid to vapour"
        },
        {
          "id": "deposit",
          "label": "What formed on the cooler inner walls of the funnel?",
          "options": [
            "White/solid crystalline sublimate",
            "Water droplets",
            "No change"
          ],
          "answer": "White/solid crystalline sublimate"
        },
        {
          "id": "change_type",
          "label": "Type of change observed",
          "options": [
            "Physical change (reversible)",
            "Chemical change (irreversible)"
          ],
          "answer": "Physical change (reversible)"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "A sublimable solid on heating converts directly into vapours without turning into a liquid, and on cooling deposits back directly as solid crystals on the walls of the funnel."
    ],
    "precautions": [
      "Heat the sample slowly and carefully.",
      "Plug the stem of the funnel securely with cotton.",
      "The mouth size of the funnel and china dish should be comparable.",
      "Do not remove the funnel while it is hot."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Easily available moth repellent balls (naphthalene) can be crushed and used as a sample in this experiment."
    ],
    "applications": [
      "Purification of sublimable solids (e.g., iodine, camphor, ammonium chloride).",
      "Naphthalene balls in cupboards slowly sublime to repel insects.",
      "Dry ice (solid CO₂) sublimes to produce cooling without leaving liquid residue."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "In your view, what could be the reason for direct conversion of some solids to vapours and vice-versa?",
        "a": "Sublimable solids have weak intermolecular forces and very high vapour pressure in the solid state, so heating supplies enough energy for particles to escape straight into the gaseous state without melting."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Is the conversion of solid to vapours in this experiment a physical or a chemical change?",
        "a": "It is a physical change because no new chemical substance is formed; the vapours cool back into the exact same solid."
      },
      {
        "type": "short",
        "source": "end",
        "q": "List some applications of sublimation in daily life.",
        "a": "Naphthalene mothballs repelling insects, camphor air fresheners/ritual use, dry ice refrigeration/stage fog, and purifying ammonium chloride or iodine."
      }
    ],
    "examGuide": {
      "topics": [
        "Phase diagram & Triple Point",
        "Sublimation vs Deposition",
        "Enthalpy of sublimation",
        "Examples of sublimable substances"
      ],
      "extraFormulas": [
        {
          "label": "Hess's Energy Relation",
          "expr": "ΔH_sublimation = ΔH_fusion + ΔH_vaporisation"
        }
      ],
      "deepNotes": [
        "Why do substances like dry ice (CO₂), iodine, camphor, naphthalene, and NH₄Cl sublime at 1 atm? On a phase diagram, their TRIPLE POINT pressure is higher than (or vapour pressure near melting exceeds) atmospheric pressure, so solid converts directly into gas.",
        "Technically, Solid → Gas is sublimation, and the reverse Gas → Solid on the cool funnel walls is called DEPOSITION (or desublimation)."
      ],
      "traps": [
        "Ammonium chloride actually undergoes thermal dissociation on strong heating: NH₄Cl(s) ⇌ NH₃(g) + HCl(g), which recombine back into solid NH₄Cl on the cooler funnel walls — a classic high-level twist question!"
      ],
      "viva": [
        {
          "q": "Which gas at −78 °C is called dry ice and why?",
          "a": "Solid CO₂ — because at 1 atm it sublimes directly into CO₂ gas without melting into a wet liquid."
        }
      ]
    }
  },
  {
    "id": 7,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Process of Evaporation",
    "title": "Study the Process of Evaporation",
    "aim": "To study the process of evaporation.",
    "simType": "evaporation",
    "simConfig": {
      "samples": [
        {
          "id": "water",
          "label": "Tap Water (50 mL)",
          "needsHeat": true,
          "vol": 50,
          "color": "#bae6fd"
        },
        {
          "id": "spirit",
          "label": "Spirit (15 mL)",
          "needsHeat": false,
          "vol": 15,
          "color": "#e0e7ff"
        }
      ]
    },
    "theory": [
      "Particles of matter are continuously moving and possess different kinetic energies at any given temperature.",
      "At the surface of a liquid, a small fraction of particles with higher kinetic energy overcomes intermolecular forces of attraction and escapes into the vapour state.",
      "This change of liquid into vapour at any temperature below its boiling point is called evaporation."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "water",
        "label": "Tap water (50 mL)",
        "kind": "chemical"
      },
      {
        "id": "spirit",
        "label": "Spirit (10–15 mL)",
        "kind": "chemical"
      },
      {
        "id": "china_dish",
        "label": "China dish",
        "kind": "apparatus"
      },
      {
        "id": "tripod",
        "label": "Tripod stand",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Burner",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place tripod stand on the lab bench",
        "requires": "tripod"
      },
      {
        "id": "c2",
        "text": "Keep burner beneath tripod (for water only — NEVER spirit!)",
        "requires": "burner"
      },
      {
        "id": "c3",
        "text": "Set china dish on bench / tripod",
        "requires": "china_dish"
      },
      {
        "id": "c4",
        "text": "Keep 50 mL tap water ready",
        "requires": "water"
      },
      {
        "id": "c5",
        "text": "Keep 10–15 mL spirit away from direct flame",
        "requires": "spirit"
      }
    ],
    "procedure": [
      "Take about 50 mL tap water in a china dish and place it over the tripod stand.",
      "Heat the china dish slowly with the burner and watch the water level drop until all water evaporates.",
      "Turn off the burner. Take 10–15 mL of spirit in a clean china dish and mark its initial level.",
      "Leave the spirit undisturbed at room temperature — DO NOT heat it directly on a flame.",
      "Observe how quickly the spirit completely evaporates at room temperature."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "wat_evap",
          "label": "Water evaporation behaviour",
          "options": [
            "Evaporates noticeably on heating",
            "Evaporates instantly at room temperature"
          ],
          "answer": "Evaporates noticeably on heating"
        },
        {
          "id": "sp_evap",
          "label": "Spirit evaporation behaviour",
          "options": [
            "Evaporates quickly at room temperature",
            "Needs heating above 100 °C"
          ],
          "answer": "Evaporates quickly at room temperature"
        },
        {
          "id": "volatility",
          "label": "Which liquid is more volatile?",
          "options": [
            "Spirit (weaker intermolecular forces)",
            "Water (stronger intermolecular forces)"
          ],
          "answer": "Spirit (weaker intermolecular forces)"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Water evaporates on heating whereas spirit evaporates even at room temperature.",
      "The tendency of a liquid to vapourise (volatility) depends on the strength of intermolecular attractions within the liquid."
    ],
    "precautions": [
      "Never heat a container containing spirit directly on a flame — spirit is highly flammable; use a water bath if required."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "A container containing spirit must never be heated directly on a flame; use a water bath if required.",
      "Solvents that evaporate fast at room temperature are called 'highly volatile' solvents (e.g., ether, acetone, petroleum ether, benzene)."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "How is the crystallisation of sugar from its solution related to evaporation?",
        "a": "When water evaporates from a sugar solution, the concentration of sugar increases until it becomes supersaturated and pure sugar crystals separate out."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How would the presence of sodium chloride in water affect its evaporation tendency?",
        "a": "Adding sodium chloride decreases the rate of evaporation because dissolved salt ions occupy part of the surface and attract water molecules, reducing the number of water molecules able to escape."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Does evaporation increase if the surface area of the container increases?",
        "a": "Yes. Evaporation is a surface phenomenon, so a larger surface area exposes more liquid molecules to the air and speeds up evaporation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Will an increase in temperature affect the rate of evaporation? Justify your answer.",
        "a": "Yes, it increases evaporation. Higher temperature raises the average kinetic energy of particles, allowing more surface molecules to break free from intermolecular attractions."
      },
      {
        "type": "short",
        "source": "end",
        "q": "On a rainy day, the rate of evaporation decreases. Why?",
        "a": "Humidity (water vapour already in the air) is very high on a rainy day, so the air cannot hold much more water vapour, slowing evaporation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Amongst evaporation and condensation which process is more indisciplined? Justify your answer.",
        "a": "Evaporation is more 'indisciplined' (random/disordered) because liquid molecules escape into the freely moving, highly disordered vapour state, increasing randomness (entropy)."
      }
    ],
    "examGuide": {
      "topics": [
        "Evaporation vs Boiling differences",
        "Cooling effect (latent heat)",
        "4 factors controlling evaporation",
        "Humidity & wet-bulb cooling"
      ],
      "extraFormulas": [
        {
          "label": "4 Key Factors",
          "expr": "Rate ↑ with Surface Area ↑, Temp ↑, Wind Speed ↑, Humidity ↓"
        }
      ],
      "deepNotes": [
        "Evaporation happens at ALL temperatures below boiling point (surface phenomenon), whereas boiling happens ONLY at the boiling point throughout the bulk liquid (bulk phenomenon with bubbles).",
        "Evaporation ALWAYS causes cooling because the highest-energy molecules escape first, lowering the average kinetic energy (temperature) of the remaining liquid (sweat cooling, earthen matka pots, desert coolers, spirit feeling cold on skin!)."
      ],
      "traps": [
        "Volatile liquids (spirit, acetone, ether) feel colder on your palm than water because they evaporate MUCH faster, absorbing latent heat rapidly."
      ],
      "viva": [
        {
          "q": "Why do desert coolers cool better on hot, dry days than on humid rainy days?",
          "a": "Low humidity allows rapid evaporation of water, absorbing large latent heat from the incoming air."
        }
      ]
    }
  },
  {
    "id": 8,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Boiling Point & Melting Point",
    "title": "Boiling Point of Water & Melting Point of Ice",
    "aim": "To determine the boiling point of water and melting point of ice.",
    "simType": "phase_change",
    "simConfig": {
      "waterData": [
        {
          "t": 0,
          "temp": 25
        },
        {
          "t": 2,
          "temp": 42
        },
        {
          "t": 4,
          "temp": 60
        },
        {
          "t": 6,
          "temp": 78
        },
        {
          "t": 7,
          "temp": 87
        },
        {
          "t": 8,
          "temp": 94
        },
        {
          "t": 9,
          "temp": 100
        },
        {
          "t": 10,
          "temp": 100
        },
        {
          "t": 11,
          "temp": 100
        },
        {
          "t": 12,
          "temp": 100
        }
      ],
      "iceData": [
        {
          "t": 0,
          "temp": -2,
          "state": "solid"
        },
        {
          "t": 1,
          "temp": 0,
          "state": "partly solid / partly liquid"
        },
        {
          "t": 2,
          "temp": 0,
          "state": "partly solid / partly liquid"
        },
        {
          "t": 3,
          "temp": 0,
          "state": "partly solid / partly liquid"
        },
        {
          "t": 4,
          "temp": 0,
          "state": "partly solid / partly liquid"
        },
        {
          "t": 5,
          "temp": 1,
          "state": "liquid"
        },
        {
          "t": 6,
          "temp": 2,
          "state": "liquid"
        },
        {
          "t": 7,
          "temp": 3,
          "state": "liquid"
        }
      ]
    },
    "theory": [
      "The temperature at which a solid changes into its liquid state is called its melting point. During melting, the temperature remains constant until the entire solid turns into liquid (energy goes into latent heat of fusion).",
      "The temperature at which a liquid changes into its vapour state is called its boiling point. Once attained, the temperature remains constant until all the liquid converts into vapour (latent heat of vapourisation)."
    ],
    "formulas": [
      {
        "label": "Standard Pure Water (1 atm)",
        "expr": "Melting Point = 0 °C (273 K)  |  Boiling Point = 100 °C (373 K)"
      }
    ],
    "materials": [
      {
        "id": "rb_flask",
        "label": "Round bottom flask (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "cork",
        "label": "Double-bored cork + glass tube",
        "kind": "apparatus"
      },
      {
        "id": "beaker",
        "label": "Beaker (100 mL)",
        "kind": "apparatus"
      },
      {
        "id": "thermometer",
        "label": "Thermometer (−10 °C to 110 °C)",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      },
      {
        "id": "tripod",
        "label": "Tripod stand + wire gauze + lab stand",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Spirit lamp / gas burner",
        "kind": "apparatus"
      },
      {
        "id": "water",
        "label": "Water (150 mL)",
        "kind": "chemical"
      },
      {
        "id": "ice",
        "label": "Crushed ice",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place tripod with wire gauze and burner",
        "requires": "tripod"
      },
      {
        "id": "c2",
        "text": "Mount round bottom flask (250 mL) with 150 mL water",
        "requires": "rb_flask"
      },
      {
        "id": "c3",
        "text": "Fit two-bored cork with glass tube (bulb stays above water!)",
        "requires": "cork"
      },
      {
        "id": "c4",
        "text": "Suspend thermometer (−10 °C to 110 °C) in steam / crushed ice",
        "requires": "thermometer"
      },
      {
        "id": "c5",
        "text": "Keep stop-watch ready to log intervals",
        "requires": "stopwatch"
      },
      {
        "id": "c6",
        "text": "Fill beaker half-way with crushed ice for Part B",
        "requires": "ice"
      }
    ],
    "procedure": [
      "Part A (Boiling Point): Note thermometer range & least count. Pour 150 mL water into the 250 mL round-bottom flask and close with the two-bored cork carrying the thermometer (bulb hangs in air ABOVE water!) and a glass steam-exit tube.",
      "Heat gently over wire gauze on a tripod stand. Start the stopwatch and log temperature every 2 minutes; once above 80 °C, log every 1 minute.",
      "Continue recording for 4–5 minutes after vigorous boiling starts to confirm the constant plateau.",
      "Part B (Melting Point): Half-fill a 100 mL beaker with crushed ice and embed the thermometer bulb completely inside (not touching walls).",
      "Log state of ice and temperature every 1 minute until all ice melts and water warms to 2–3 °C."
    ],
    "observations": {
      "numeric": [
        {
          "id": "bp_obs",
          "label": "Observed constant Boiling Point of water",
          "unit": "°C",
          "placeholder": "100",
          "sample": 100
        },
        {
          "id": "mp_obs",
          "label": "Observed constant Melting Point of ice",
          "unit": "°C",
          "placeholder": "0",
          "sample": 0
        }
      ],
      "calculations": [],
      "qualitative": [
        {
          "id": "temp_melt",
          "label": "Temperature while ice melts",
          "options": [
            "Remains constant at 0 °C",
            "Rises steadily throughout"
          ],
          "answer": "Remains constant at 0 °C"
        },
        {
          "id": "temp_boil",
          "label": "Temperature while water boils",
          "options": [
            "Remains constant at 100 °C",
            "Keeps rising above 100 °C"
          ],
          "answer": "Remains constant at 100 °C"
        }
      ]
    },
    "results": [
      "Boiling point of water = {bp_obs} °C (constant temperature plateau during boiling).",
      "Melting point of ice = {mp_obs} °C (constant temperature plateau while ice transforms to liquid water)."
    ],
    "precautions": [
      "Boiling point: Fix the thermometer bulb ABOVE the water surface (in the steam), never touching the water.",
      "Boiling point: Record temperature and time simultaneously.",
      "Melting point: Keep the thermometer bulb completely buried inside crushed ice.",
      "Melting point: Do not let the thermometer touch the beaker walls.",
      "Melting point: Record temperature and time simultaneously."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Under standard atmospheric conditions, boiling point of pure water is 100 °C and melting point of pure ice is 0 °C.",
      "Both values may shift due to dissolved impurities and variations in atmospheric pressure."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why is the bulb of thermometer kept above the surface of water while determining the boiling point of water?",
        "a": "To measure the temperature of pure steam (vapour) leaving the boiling water. Dissolved impurities in liquid water can elevate its boiling temperature slightly, whereas pure steam remains at the true boiling point."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why does the temperature remain unchanged until the entire solid changes into liquid even if we are heating the solid?",
        "a": "All supplied heat energy is used to overcome the intermolecular forces of attraction between solid particles (latent heat of fusion) rather than raising their kinetic energy."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why do we fix a two-holed cork in the round bottom flask while determining the boiling point of water?",
        "a": "One hole holds the thermometer to measure vapour temperature, and the second hole holds a glass tube allowing steam to escape safely so dangerous pressure does not build up inside the flask."
      }
    ],
    "examGuide": {
      "topics": [
        "Latent heat of fusion & vaporisation",
        "Heating curve plateaus",
        "Effect of pressure & impurities",
        "Regelation of ice"
      ],
      "extraFormulas": [
        {
          "label": "Latent Heat Values (water)",
          "expr": "L_fusion = 3.34×10⁵ J/kg  |  L_vap = 2.26×10⁶ J/kg"
        },
        {
          "label": "Sensible Heat",
          "expr": "Q = m c ΔT   |   Phase change: Q = m L"
        }
      ],
      "deepNotes": [
        "Steam at 100 °C causes far more severe burns than boiling water at 100 °C because steam carries extra latent heat of vaporisation (2260 J per gram!).",
        "Impurities (like adding salt to water): RAISE the boiling point (boiling point elevation) and LOWER the melting point (freezing point depression — used to melt road ice!).",
        "Higher pressure (pressure cooker) raises water's boiling point above 100 °C, cooking food faster. At high altitude (low pressure), water boils below 100 °C."
      ],
      "traps": [
        "Adding salt to crushed ice creates a freezing mixture that can drop to −18 °C (used to freeze kulfi/ice cream!)."
      ],
      "viva": [
        {
          "q": "At Shimla or Leh (high altitude), does water boil above or below 100 °C?",
          "a": "BELOW 100 °C because atmospheric pressure is lower, so vapour pressure matches air pressure at a lower temperature."
        }
      ]
    }
  },
  {
    "id": 9,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Saturated Solution & Solubility",
    "title": "Saturated Salt Solution & Solubility at Room Temp",
    "aim": "To prepare a saturated solution of common salt in distilled water and to determine its solubility at room temperature.",
    "simType": "solubility",
    "simConfig": {
      "roomTemp": 25,
      "saltSolubility": 36.0,
      "beakerMass": 110,
      "dishMass": 65
    },
    "theory": [
      "A saturated solution is one in which no more solute can dissolve in a given amount of solvent at a particular temperature.",
      "Solubility is defined as the mass of solute (in grams) dissolved in 100 g of solvent to form a saturated solution at that temperature."
    ],
    "formulas": [
      {
        "label": "Density Method (100 mL water)",
        "expr": "Solubility = (m₂ − m₁) − 100  g per 100 g water"
      },
      {
        "label": "Evaporation Method (25 mL water)",
        "expr": "Solubility = (m₃ / 25) × 100  g per 100 g water"
      }
    ],
    "materials": [
      {
        "id": "salt",
        "label": "Common salt (or sugar)",
        "kind": "chemical"
      },
      {
        "id": "dist_water",
        "label": "Distilled water",
        "kind": "chemical"
      },
      {
        "id": "beakers",
        "label": "Three beakers (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "stirrer",
        "label": "Stirring rod",
        "kind": "apparatus"
      },
      {
        "id": "filter_funnel",
        "label": "Filter paper + funnel",
        "kind": "apparatus"
      },
      {
        "id": "china_dish",
        "label": "China dish + watch glass",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Tripod stand + burner",
        "kind": "apparatus"
      },
      {
        "id": "spring_bal",
        "label": "Spring balance (0–250 g, LC 1 g) + bag",
        "kind": "apparatus"
      },
      {
        "id": "meas_cyl",
        "label": "Measuring cylinder (100 mL)",
        "kind": "apparatus"
      },
      {
        "id": "thermometer",
        "label": "Thermometer (−10 °C to 110 °C)",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Hang thermometer in air to record room temperature",
        "requires": "thermometer"
      },
      {
        "id": "c2",
        "text": "Measure 100 mL distilled water into beaker using cylinder",
        "requires": "dist_water"
      },
      {
        "id": "c3",
        "text": "Keep common salt & stirring rod ready",
        "requires": "salt"
      },
      {
        "id": "c4",
        "text": "Set up funnel + filter paper to remove undissolved salt",
        "requires": "filter_funnel"
      },
      {
        "id": "c5",
        "text": "Check spring balance pointer at zero for weighing",
        "requires": "spring_bal"
      },
      {
        "id": "c6",
        "text": "Keep china dish & burner ready for evaporation method",
        "requires": "china_dish"
      }
    ],
    "procedure": [
      "Note room temperature in °C and Kelvin (K = °C + 273).",
      "Part A: Take 100 mL distilled water in a beaker. Warm slightly (2–5 °C above room temp) and add common salt with constant stirring until no more dissolves. Cool slowly to room temperature and filter out undissolved salt.",
      "Part B(i) Density Method: Weigh empty 250 mL beaker (m₁), pour 100 mL saturated solution into it, and weigh again (m₂). Compute solute mass = (m₂ − m₁) − 100 g.",
      "Part B(ii) Evaporation Method: Weigh empty china dish (m₁), pour 25 mL saturated solution, evaporate all water gently on burner, cool, and weigh dish + dry salt (m₂). Solubility = ((m₂ − m₁)/25) × 100."
    ],
    "observations": {
      "numeric": [
        {
          "id": "rt_c",
          "label": "Room temperature",
          "unit": "°C",
          "placeholder": "25",
          "sample": 25
        },
        {
          "id": "d_m1",
          "label": "Density Method — Empty beaker (m₁)",
          "unit": "g",
          "placeholder": "110",
          "sample": 110
        },
        {
          "id": "d_m2",
          "label": "Density Method — Beaker + 100 mL soln (m₂)",
          "unit": "g",
          "placeholder": "246",
          "sample": 246
        },
        {
          "id": "e_m1",
          "label": "Evap Method — Empty china dish (m₁)",
          "unit": "g",
          "placeholder": "65",
          "sample": 65
        },
        {
          "id": "e_m2",
          "label": "Evap Method — Dish + dry salt (m₂)",
          "unit": "g",
          "placeholder": "74",
          "sample": 74
        }
      ],
      "calculations": [
        {
          "id": "rt_k",
          "label": "Room temperature (K)",
          "unit": "K",
          "formula": "rt_c + 273"
        },
        {
          "id": "sol_density",
          "label": "Solubility (Density Method)",
          "unit": "g/100g",
          "formula": "(d_m2 - d_m1) - 100"
        },
        {
          "id": "sol_evap",
          "label": "Solubility (Evaporation Method)",
          "unit": "g/100g",
          "formula": "((e_m2 - e_m1) / 25) * 100"
        }
      ],
      "qualitative": []
    },
    "results": [
      "At room temperature ({rt_c} °C / {rt_k} K), solubility of common salt by Density Method = {sol_density} g per 100 g distilled water.",
      "By Evaporation Method = {sol_evap} g per 100 g distilled water."
    ],
    "precautions": [
      "Hold the spring balance vertically and confirm its pointer is at zero mark.",
      "Note spring balance readings only when the pointer comes to rest.",
      "Keep the measuring cylinder on a horizontal surface.",
      "Warm the solution slowly only 2–5 °C above room temperature and cool it slowly.",
      "Stop heating in the evaporation method as soon as all water evaporates."
    ],
    "sourcesOfError": [
      "Low sensitivity of spring balance; a physical balance provides higher accuracy.",
      "Spattering of salt if heated too vigorously during evaporation."
    ],
    "teacherNotes": [
      "Sugar may be used instead of common salt for some students.",
      "Performing Experiment 3 or 4 first helps students weigh glassware with a spring balance and polythene bag.",
      "A physical balance gives greater accuracy than a spring balance if students are trained on it.",
      "Filtered/drinking water (assumed density 1 g/mL) may substitute if distilled water is unavailable.",
      "If both methods take too long, ask students to perform just one."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "How does the solubility of a solute in a solvent change with an increase in temperature?",
        "a": "For most solid solutes in liquids, solubility increases with an increase in temperature. (For gases in liquids, solubility decreases with rising temperature.)"
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is a supersaturated solution?",
        "a": "An unstable solution that contains more dissolved solute than a normal saturated solution at that same temperature."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How can a supersaturated solution of salt in water be prepared?",
        "a": "Prepare a saturated solution at an elevated temperature and then cool it very slowly and undisturbed down to room temperature."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What happens if a saturated salt solution prepared at high temperature is (i) cooled slowly, (ii) cooled suddenly?",
        "a": "(i) Cooled slowly: excess solute separates out as large, well-formed crystals. (ii) Cooled suddenly: excess solute precipitates out rapidly as very fine, tiny crystals."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Would the solubility of NaCl in water increase or decrease in the presence of MgCl₂/CaCl₂? Explain.",
        "a": "It decreases due to the common ion effect — the extra Cl⁻ ions already present in solution shift the dissolution equilibrium backward, suppressing further dissolution of NaCl."
      }
    ],
    "examGuide": {
      "topics": [
        "Temperature dependence of solubility",
        "Le Chatelier / endothermic vs exothermic dissolution",
        "Common ion effect",
        "Crystallisation"
      ],
      "extraFormulas": [
        {
          "label": "Solubility Formula",
          "expr": "S = (Mass of solute / Mass of solvent) × 100"
        }
      ],
      "deepNotes": [
        "Notice the crucial difference between SOLUBILITY (per 100 g of SOLVENT) and MASS PERCENT (per 100 g of SOLUTION)! If 36 g salt dissolves in 100 g water: Solubility = 36 g/100 g water, while Mass % = 36/136 × 100 = 26.47%!",
        "Most solids (like KNO₃, sugar) increase sharply in solubility with temperature; NaCl increases only slightly; a few (like Ca(OH)₂, Ce₂(SO₄)₃) actually DECREASE in solubility when heated!"
      ],
      "traps": [
        "Always divide by mass of SOLVENT (not total solution) for solubility!"
      ],
      "viva": [
        {
          "q": "If solubility of salt is 25 g per 100 g water, what is its mass percentage?",
          "a": "25 / (100 + 25) × 100 = 20%."
        }
      ]
    }
  },
  {
    "id": 10,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "10% Salt Solution by Mass",
    "title": "Prepare a 10% by Mass Common Salt Solution",
    "aim": "To prepare a solution of common salt of 10% composition by mass.",
    "simType": "mass_percent",
    "simConfig": {
      "targetPercent": 10,
      "targetTotalMass": 100,
      "watchGlassMass": 18.5
    },
    "theory": [
      "Mass percent concentration is defined as the mass of solute (in grams) present per 100 g of solution.",
      "A 10% by mass solution contains 10 g of solute dissolved in 90 g (= 90 mL, since ρ = 1 g/mL) of distilled water to make exactly 100 g of solution."
    ],
    "formulas": [
      {
        "label": "Mass Percent",
        "expr": "Mass % = (Mass of solute ÷ Mass of solution) × 100"
      },
      {
        "label": "For 100 g of 10% Solution",
        "expr": "Salt = 10 g  +  Water = 90 g (90 mL)"
      }
    ],
    "materials": [
      {
        "id": "salt",
        "label": "Common salt (NaCl)",
        "kind": "chemical"
      },
      {
        "id": "dist_water",
        "label": "Distilled water (90 mL)",
        "kind": "chemical"
      },
      {
        "id": "watch_glass",
        "label": "Watch glass",
        "kind": "apparatus"
      },
      {
        "id": "phys_bal",
        "label": "Physical balance",
        "kind": "apparatus"
      },
      {
        "id": "meas_cyl",
        "label": "Measuring cylinder (100 mL)",
        "kind": "apparatus"
      },
      {
        "id": "beaker",
        "label": "Beaker (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "stirrer",
        "label": "Stirring rod",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Set physical balance level and check pointer rest",
        "requires": "phys_bal"
      },
      {
        "id": "c2",
        "text": "Keep clean dry watch glass ready for weighing",
        "requires": "watch_glass"
      },
      {
        "id": "c3",
        "text": "Measure 90 mL distilled water with cylinder",
        "requires": "meas_cyl"
      },
      {
        "id": "c4",
        "text": "Keep 250 mL beaker ready",
        "requires": "beaker"
      },
      {
        "id": "c5",
        "text": "Keep common salt & glass stirring rod ready",
        "requires": "salt"
      }
    ],
    "procedure": [
      "Calculate required masses: 10 g NaCl + 90 g (= 90 mL) distilled water = 100 g solution.",
      "Weigh the empty dry watch glass on the physical balance (m₁).",
      "Add common salt onto the watch glass until the reading equals m₁ + 10 g.",
      "Measure exactly 90 mL of distilled water in a measuring cylinder and pour into the 250 mL beaker.",
      "Transfer all 10 g salt from the watch glass into the beaker and stir thoroughly until completely dissolved."
    ],
    "observations": {
      "numeric": [
        {
          "id": "m1",
          "label": "Mass of empty watch glass (m₁)",
          "unit": "g",
          "placeholder": "18.5",
          "sample": 18.5
        },
        {
          "id": "m2",
          "label": "Mass of watch glass + salt",
          "unit": "g",
          "placeholder": "28.5",
          "sample": 28.5
        },
        {
          "id": "w_vol",
          "label": "Volume of distilled water added",
          "unit": "mL",
          "placeholder": "90",
          "sample": 90
        }
      ],
      "calculations": [
        {
          "id": "salt_m",
          "label": "Mass of NaCl added",
          "unit": "g",
          "formula": "m2 - m1"
        },
        {
          "id": "total_m",
          "label": "Total solution mass",
          "unit": "g",
          "formula": "(m2 - m1) + w_vol"
        },
        {
          "id": "pct",
          "label": "Mass % concentration",
          "unit": "%",
          "formula": "((m2 - m1) / ((m2 - m1) + w_vol)) * 100"
        }
      ],
      "qualitative": []
    },
    "results": [
      "The concentration of the prepared solution is {pct}% by mass of common salt in water ({salt_m} g salt in {total_m} g total solution)."
    ],
    "precautions": [
      "Operate the physical balance carefully with teacher guidance.",
      "Read the physical balance only when its pointer comes to rest.",
      "Keep the measuring cylinder on a horizontal surface while measuring water."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Sugar may replace common salt if desired.",
      "A physical balance is a sensitive instrument; allow students to practice using it beforehand.",
      "Filtered/drinking water (ρ = 1 g/mL) may substitute if distilled water is unavailable."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why is the density of a 10% common salt solution greater than that of pure water?",
        "a": "Dissolved salt ions fit into the intermolecular spaces between water molecules, increasing total mass substantially while volume increases only slightly — hence ρ = M/V increases."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A student is asked to prepare 250 g (approx. 250 mL) of 15% by mass sugar solution. How much sugar and water should be taken?",
        "a": "Sugar = (15 / 100) × 250 = 37.5 g. Water = 250 − 37.5 = 212.5 g (≈ 212.5 mL)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If 50 mL (50 g) of water is added to the above solution, what is the new mass percentage?",
        "a": "Total solution mass = 250 + 50 = 300 g. New mass % = (37.5 / 300) × 100 = 12.5% (it decreases by 2.5%)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "830 g of salt solution contains 50 g of common salt. Calculate its concentration in mass percentage.",
        "a": "Mass % = (50 / 830) × 100 ≈ 6.02%."
      }
    ],
    "examGuide": {
      "topics": [
        "Mass/mass %, Mass/volume %, Volume/volume %",
        "Molarity (intro)",
        "Dilution formula C₁V₁ = C₂V₂"
      ],
      "extraFormulas": [
        {
          "label": "Mass % (w/w)",
          "expr": "(m_solute / m_solution) × 100"
        },
        {
          "label": "Dilution Equation",
          "expr": "C₁m₁ = C₂m₂  (solute mass stays conserved!)"
        }
      ],
      "deepNotes": [
        "Mass percent (w/w) is independent of temperature because mass does not change with thermal expansion, unlike volume-based concentrations (w/v or molarity).",
        "10% salt solution does NOT mean 10 g salt + 100 g water! That gives 10/110 = 9.09%, NOT 10%. It must be 10 g salt + 90 g water = 100 g solution."
      ],
      "traps": [
        "Adding 50 g water to 100 g of 10% salt solution does NOT halve it — new % = 10/150 × 100 = 6.67%."
      ],
      "viva": [
        {
          "q": "How much salt is needed to make 250 g of 12% (w/w) solution?",
          "a": "Salt = 0.12 × 250 = 30 g; Water = 250 − 30 = 220 g."
        }
      ]
    }
  },
  {
    "id": 11,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Separate Sand, Salt & NH₄Cl",
    "title": "Separate Mixture of Sand, Salt & Ammonium Chloride",
    "aim": "To separate the components of a mixture of sand, common salt and ammonium chloride.",
    "simType": "separation_3",
    "simConfig": {
      "stages": [
        "Sublimation (NH₄Cl)",
        "Dissolution (Salt + Water)",
        "Filtration (Sand)",
        "Evaporation (Salt)"
      ]
    },
    "theory": [
      "Sand, common salt, and ammonium chloride form a heterogeneous mixture that can be separated sequentially using their distinct physical properties:",
      "(i) Ammonium chloride sublimes on heating directly to vapour.",
      "(ii) Sand is insoluble in water, while common salt dissolves.",
      "(iii) Common salt is recovered by evaporating the aqueous filtrate."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "mix",
        "label": "Mixture: Sand + Salt + NH₄Cl",
        "kind": "chemical"
      },
      {
        "id": "china_dish",
        "label": "China dish",
        "kind": "apparatus"
      },
      {
        "id": "funnel",
        "label": "Glass funnel + cotton plug",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Burner + tripod stand + wire gauze",
        "kind": "apparatus"
      },
      {
        "id": "beaker",
        "label": "Beaker (250 mL) + water",
        "kind": "apparatus"
      },
      {
        "id": "filter_paper",
        "label": "Filter paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place mixture of sand, salt & NH₄Cl in china dish",
        "requires": "mix"
      },
      {
        "id": "c2",
        "text": "Invert funnel with cotton plug over china dish",
        "requires": "funnel"
      },
      {
        "id": "c3",
        "text": "Set tripod, wire gauze & burner under dish",
        "requires": "burner"
      },
      {
        "id": "c4",
        "text": "Keep beaker with water ready to dissolve residue",
        "requires": "beaker"
      },
      {
        "id": "c5",
        "text": "Fold filter paper into cone for filtration stage",
        "requires": "filter_paper"
      }
    ],
    "procedure": [
      "Stage 1 (Sublimation): Heat the mixture in a china dish covered by an inverted funnel with a cotton plug (and wet cotton outside). Ammonium chloride sublimes and deposits on the funnel walls.",
      "Stage 2 (Dissolution): Cool and transfer the residue (sand + common salt) into a beaker containing water and stir well. Salt dissolves; sand remains insoluble.",
      "Stage 3 (Filtration): Pour the mixture through a folded filter paper in a funnel. Sand stays on the paper as residue; salt solution passes through as filtrate.",
      "Stage 4 (Evaporation): Heat the salt solution filtrate in the china dish until all water evaporates, leaving pure dry common salt."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "s1",
          "label": "Component separated by Sublimation",
          "options": [
            "Ammonium chloride (NH₄Cl)",
            "Sand",
            "Common salt"
          ],
          "answer": "Ammonium chloride (NH₄Cl)"
        },
        {
          "id": "s2",
          "label": "Component left as Filtration Residue",
          "options": [
            "Sand",
            "Common salt",
            "Ammonium chloride"
          ],
          "answer": "Sand"
        },
        {
          "id": "s3",
          "label": "Component recovered by Evaporation",
          "options": [
            "Common salt (NaCl)",
            "Sand",
            "Ammonium chloride"
          ],
          "answer": "Common salt (NaCl)"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Using sequential physical separation methods — Sublimation → Dissolution → Filtration → Evaporation — ammonium chloride, sand, and common salt are completely separated."
    ],
    "precautions": [
      "Carry out the sublimation process slowly and carefully.",
      "Pour liquid gently down a glass rod during filtration so the filter paper does not tear."
    ],
    "sourcesOfError": [
      "Because laboratory sublimation setups are not perfectly airtight, recovery of ammonium chloride is less than 100%."
    ],
    "teacherNotes": [
      "Do not substitute soil for sand — soil forms a colloidal suspension and gives a cloudy filtrate.",
      "Because lab sublimation apparatus is not airtight, NH₄Cl recovery will not be 100%.",
      "Cover the outer funnel wall with wet cotton to condense NH₄Cl vapours rapidly.",
      "Separating the water-soluble sublimable component (NH₄Cl) first via sublimation avoids having two water-soluble salts mixed in solution."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "If the mixture had been dissolved in water first, what difficulty would arise?",
        "a": "Both ammonium chloride and common salt are water-soluble, so filtration would only separate sand, leaving NH₄Cl and NaCl dissolved together in the filtrate — much harder to separate cleanly."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Instead of common salt, if one component is sulphur, how would you separate NH₄Cl, sand, and sulphur?",
        "a": "First sublime NH₄Cl. Next add carbon disulphide (CS₂) to dissolve sulphur (sand is insoluble). Filter off sand, then carefully evaporate CS₂ (away from flame!) to recover sulphur."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Can two components of a mixture that are both soluble in water be separated by any technique? Justify.",
        "a": "Yes — techniques like fractional crystallisation (using differences in solubility with temperature), distillation (if boiling points differ), or chromatography can separate two water-soluble substances."
      }
    ],
    "examGuide": {
      "topics": [
        "Order-of-separation strategy",
        "Solubility vs volatility matrix",
        "Alternative solvent separation (CS₂)"
      ],
      "extraFormulas": [
        {
          "label": "Optimal Order Rule",
          "expr": "Sublime volatile solid FIRST → Dissolve soluble → Filter insoluble → Evaporate"
        }
      ],
      "deepNotes": [
        "Exam papers love changing one component (e.g., sand + camphor + sugar, or sulphur + iron + salt, or sand + iodine + NaCl). Always build a 3×3 property grid: Magnetic? Sublimes? Water-soluble? CS₂-soluble?",
        "If soil replaces sand, soil contains clay particles (1–1000 nm) that form a stable colloid and pass straight through ordinary filter paper."
      ],
      "traps": [
        "Remember CS₂ is EXTREMELY flammable — never heat CS₂ on a Bunsen burner!"
      ],
      "viva": [
        {
          "q": "How would you separate iron filings, ammonium chloride, and sand?",
          "a": "1) Bar magnet removes iron filings. 2) Sublimation removes NH₄Cl. 3) Sand remains behind."
        }
      ]
    }
  },
  {
    "id": 12,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "True Solutions & Suspensions",
    "title": "Identify True Solutions and Suspensions",
    "aim": "To prepare solutions of various substances and to identify them as true solutions and suspensions.",
    "simType": "solutions_mix",
    "simConfig": {
      "solutes": [
        {
          "id": "nacl",
          "label": "Common Salt (NaCl)",
          "nature": "Homogeneous",
          "type": "True solution",
          "color": "#f1f9fe",
          "scatters": false,
          "settles": false
        },
        {
          "id": "sugar",
          "label": "Sugar",
          "nature": "Homogeneous",
          "type": "True solution",
          "color": "#f8fafc",
          "scatters": false,
          "settles": false
        },
        {
          "id": "baking_soda",
          "label": "Baking Soda",
          "nature": "Homogeneous",
          "type": "True solution",
          "color": "#f1f5f9",
          "scatters": false,
          "settles": false
        },
        {
          "id": "chalk",
          "label": "Chalk Powder",
          "nature": "Heterogeneous",
          "type": "Suspension",
          "color": "#e2e8f0",
          "scatters": true,
          "settles": true
        },
        {
          "id": "sand",
          "label": "Sand",
          "nature": "Heterogeneous",
          "type": "Suspension",
          "color": "#d6b98c",
          "scatters": true,
          "settles": true
        },
        {
          "id": "sulphur",
          "label": "Sulphur Powder",
          "nature": "Heterogeneous",
          "type": "Suspension",
          "color": "#fef08a",
          "scatters": true,
          "settles": true
        }
      ]
    },
    "theory": [
      "A true solution is a homogeneous mixture whose solute and solvent particles are extremely small (~1 nm) and invisible to the naked eye.",
      "A suspension is a heterogeneous mixture whose solute particles are larger than 0.1 mm (1000+ nm), visible to the naked eye, scatter light, and settle down on standing."
    ],
    "formulas": [
      {
        "label": "Particle Size Comparison",
        "expr": "True Solution ≈ 1 nm  |  Colloid 1–1000 nm  |  Suspension > 0.1 mm"
      }
    ],
    "materials": [
      {
        "id": "solutes",
        "label": "Salt, sugar, baking soda, chalk, sand, sulphur",
        "kind": "chemical"
      },
      {
        "id": "beaker",
        "label": "Beaker (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "water",
        "label": "Water (100 mL per test)",
        "kind": "chemical"
      },
      {
        "id": "stirrer",
        "label": "Glass stirrer rod",
        "kind": "apparatus"
      },
      {
        "id": "torch",
        "label": "Torch (for light-scattering check)",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place 250 mL beaker on bench",
        "requires": "beaker"
      },
      {
        "id": "c2",
        "text": "Keep water ready (100 mL per sample)",
        "requires": "water"
      },
      {
        "id": "c3",
        "text": "Arrange all 6 fine powder solute samples",
        "requires": "solutes"
      },
      {
        "id": "c4",
        "text": "Keep glass stirring rod ready",
        "requires": "stirrer"
      },
      {
        "id": "c5",
        "text": "Keep torch ready to test light scattering",
        "requires": "torch"
      }
    ],
    "procedure": [
      "Add a small amount of one solid sample into 100 mL water in a beaker.",
      "Stir thoroughly with a glass rod and let the beaker stand undisturbed for a minute.",
      "Shine a torch beam horizontally through the mixture to check scattering.",
      "Record whether it is homogeneous or heterogeneous (true solution or suspension). Repeat for all samples."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "nacl",
          "label": "Common salt + water",
          "options": [
            "Homogeneous — True solution",
            "Heterogeneous — Suspension"
          ],
          "answer": "Homogeneous — True solution"
        },
        {
          "id": "sugar",
          "label": "Sugar + water",
          "options": [
            "Homogeneous — True solution",
            "Heterogeneous — Suspension"
          ],
          "answer": "Homogeneous — True solution"
        },
        {
          "id": "baking_soda",
          "label": "Baking soda + water",
          "options": [
            "Homogeneous — True solution",
            "Heterogeneous — Suspension"
          ],
          "answer": "Homogeneous — True solution"
        },
        {
          "id": "chalk",
          "label": "Chalk powder + water",
          "options": [
            "Homogeneous — True solution",
            "Heterogeneous — Suspension"
          ],
          "answer": "Heterogeneous — Suspension"
        },
        {
          "id": "sand",
          "label": "Sand + water",
          "options": [
            "Homogeneous — True solution",
            "Heterogeneous — Suspension"
          ],
          "answer": "Heterogeneous — Suspension"
        },
        {
          "id": "sulphur",
          "label": "Sulphur powder + water",
          "options": [
            "Homogeneous — True solution",
            "Heterogeneous — Suspension"
          ],
          "answer": "Heterogeneous — Suspension"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Common salt, sugar, and baking soda form homogeneous TRUE SOLUTIONS in water.",
      "Chalk powder, sand, and sulphur powder form heterogeneous SUSPENSIONS in water (particles settle on standing and scatter light)."
    ],
    "precautions": [
      "Use fine powder samples for consistent comparison.",
      "Allow each stirred mixture to stand undisturbed before concluding."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Provide fine powder samples to students.",
      "Passing a beam of light from a torch clearly demonstrates light scattering in suspensions."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why are the particles of a true solution not visible to the naked eye?",
        "a": "Because solute particles in a true solution are extremely tiny (of the order of 1 nm = 10⁻⁹ m), far smaller than the naked eye limit (~0.1 mm)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the order of size of a particle visible to the naked eye?",
        "a": "Greater than 0.1 mm (10⁻⁴ m)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What different separation techniques apply to homogeneous and heterogeneous mixtures?",
        "a": "Homogeneous (true solutions): evaporation, distillation, crystallisation, chromatography. Heterogeneous (suspensions): filtration, sedimentation & decantation, centrifugation, separating funnel."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is observed when a beam of light is passed through a true solution vs a suspension?",
        "a": "In a true solution, the light path is NOT visible (no scattering). In a suspension, particles scatter light so the beam path becomes visible (until particles settle down)."
      }
    ],
    "examGuide": {
      "topics": [
        "Tyndall effect conditions",
        "Brownian motion",
        "True solution vs colloid vs suspension master table"
      ],
      "extraFormulas": [
        {
          "label": "Size Thresholds",
          "expr": "True < 1 nm  |  Colloid 1–1000 nm  |  Suspension > 1000 nm"
        }
      ],
      "deepNotes": [
        "Even if a mixture LOOKS clear to the naked eye (like diluted milk or starch water), shine a laser/torch through it: if the beam path lights up, it is NOT a true solution — it is a colloid showing the Tyndall effect!",
        "Alloys (brass, bronze, steel) and air are solid/gas TRUE SOLUTIONS (homogeneous mixtures)."
      ],
      "traps": [
        "Colloids are HETEROGENEOUS even though they look homogeneous to the naked eye — a favourite Class 9 VVM MCQ trap!"
      ],
      "viva": [
        {
          "q": "Can filtration with ordinary filter paper separate starch colloid from water?",
          "a": "No — colloidal particles pass straight through ordinary filter paper pores. You need centrifugation or ultra-filtration."
        }
      ]
    }
  },
  {
    "id": 13,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Colloidal Sulphur vs Others",
    "title": "Colloidal Solution of Sulphur vs True Solution & Suspension",
    "aim": "To prepare a colloidal solution of sulphur and differentiate it from a true solution and a suspension on the basis of transparency and filtration.",
    "simType": "colloid_tubes",
    "simConfig": {
      "tubes": [
        {
          "id": "A",
          "label": "Tube A: Sulphur Colloid",
          "formula": "H₂S + 2HNO₃ → 2H₂O + S + 2NO₂",
          "transparency": "Translucent (milky)",
          "filtration": "Passes through filter paper completely",
          "stability": "Stable (does not settle)"
        },
        {
          "id": "B",
          "label": "Tube B: Common Salt Solution",
          "formula": "NaCl(s) + H₂O → Na⁺ + Cl⁻",
          "transparency": "Transparent (clear)",
          "filtration": "Passes through filter paper completely",
          "stability": "Stable"
        },
        {
          "id": "C",
          "label": "Tube C: Chalk Suspension",
          "formula": "CaCO₃(s) in H₂O",
          "transparency": "Opaque / cloudy",
          "filtration": "Leaves chalk residue on filter paper",
          "stability": "Unstable (settles down)"
        }
      ]
    },
    "theory": [
      "A colloidal solution of sulphur in water is prepared by oxidising hydrogen sulphide (H₂S) gas with concentrated nitric acid (HNO₃).",
      "True solutions are homogeneous and transparent; colloids are heterogeneous yet translucent and pass through ordinary filter paper without settling; suspensions are heterogeneous, opaque, settle on standing, and are separated by filtration."
    ],
    "formulas": [
      {
        "label": "Main Reaction",
        "expr": "H₂S(aq) + 2HNO₃(aq) → 2H₂O(l) + S(s) [colloid] + 2NO₂(g)"
      },
      {
        "label": "Alternative (Note)",
        "expr": "Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S [colloid] + H₂O"
      }
    ],
    "materials": [
      {
        "id": "kipps",
        "label": "Kipp's apparatus (H₂S gas)",
        "kind": "apparatus"
      },
      {
        "id": "hno3",
        "label": "Conc. nitric acid (HNO₃)",
        "kind": "chemical"
      },
      {
        "id": "salt",
        "label": "Common salt",
        "kind": "chemical"
      },
      {
        "id": "chalk",
        "label": "Chalk powder",
        "kind": "chemical"
      },
      {
        "id": "tubes",
        "label": "Four boiling tubes + stand + glass rod",
        "kind": "apparatus"
      },
      {
        "id": "filter_paper",
        "label": "Funnel + filter paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Arrange 3 labelled boiling tubes (A, B, C) in stand",
        "requires": "tubes"
      },
      {
        "id": "c2",
        "text": "Connect Kipp's apparatus for H₂S gas (fume hood/well-ventilated)",
        "requires": "kipps"
      },
      {
        "id": "c3",
        "text": "Keep conc. HNO₃ dropper ready",
        "requires": "hno3"
      },
      {
        "id": "c4",
        "text": "Keep common salt & chalk powder samples ready",
        "requires": "salt"
      },
      {
        "id": "c5",
        "text": "Set up funnel with filter paper for filtration test",
        "requires": "filter_paper"
      }
    ],
    "procedure": [
      "Tube A (Colloid): Take 20 mL distilled water in a boiling tube, bubble H₂S gas for ~5 min (rotten-egg smell), then add drops of conc. HNO₃ and stir until the solution becomes milky.",
      "Tube B (True Solution): Dissolve 1–2 g common salt in 20 mL distilled water and stir until clear.",
      "Tube C (Suspension): Mix 1–2 g powdered chalk in 20 mL distilled water and stir.",
      "Test 1 — Transparency: Hold Tubes A, B, and C against light (and torch beam) to compare transparency.",
      "Test 2 — Filtration: Filter each tube separately through ordinary filter paper and inspect for residue."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "t_a",
          "label": "Tube A (Sulphur Colloid) — Transparency",
          "options": [
            "Translucent (milky)",
            "Completely transparent",
            "Opaque & settles quickly"
          ],
          "answer": "Translucent (milky)"
        },
        {
          "id": "t_b",
          "label": "Tube B (Salt Solution) — Transparency",
          "options": [
            "Completely transparent",
            "Translucent",
            "Opaque"
          ],
          "answer": "Completely transparent"
        },
        {
          "id": "t_c",
          "label": "Tube C (Chalk Suspension) — Transparency",
          "options": [
            "Opaque / turbid",
            "Transparent",
            "Translucent stable"
          ],
          "answer": "Opaque / turbid"
        },
        {
          "id": "f_a",
          "label": "Tube A — Filtration through filter paper",
          "options": [
            "No residue (passes through)",
            "Residue left on paper"
          ],
          "answer": "No residue (passes through)"
        },
        {
          "id": "f_c",
          "label": "Tube C — Filtration through filter paper",
          "options": [
            "Chalk residue left on paper",
            "No residue"
          ],
          "answer": "Chalk residue left on paper"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Colloids and suspensions are heterogeneous mixtures, while true solutions are homogeneous. They differ primarily by particle size: True solution (< 1 nm) < Colloid (1–1000 nm) < Suspension (> 1000 nm)."
    ],
    "precautions": [
      "Do not inhale H₂S gas — it is toxic and smells like rotten eggs.",
      "Handle concentrated nitric acid (HNO₃) carefully using a dropper."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Prepare H₂S gas in advance using Kipp's apparatus (ferrous sulphide + conc. H₂SO₄).",
      "In-situ sulphur aggregates stay in the colloidal range inside water.",
      "Sulphur forms a true solution in CCl₄ or CS₂, and a suspension if powdered sulphur is mixed in water.",
      "Alternative method: Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S (colloidal) + H₂O."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What is the effect of passing light through a colloidal solution of sulphur?",
        "a": "The colloidal sulphur particles scatter the light beam, making its path brightly visible inside the liquid — known as the Tyndall effect."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the difference in particle size among colloid, true solution, and suspension?",
        "a": "True solution: < 1 nm. Colloid: 1 nm to 1000 nm. Suspension: > 1000 nm (often > 0.1 mm, visible to naked eye)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Classify as true solution, suspension, or colloid: (i) milk, (ii) CuSO₄ solution, (iii) jam, (iv) gum, (v) soil in water, (vi) sand in water.",
        "a": "(i) Milk: Colloid. (ii) CuSO₄ solution: True solution. (iii) Jam: Colloid (gel). (iv) Gum: Colloid. (v) Soil in water: Suspension. (vi) Sand in water: Suspension."
      }
    ],
    "examGuide": {
      "topics": [
        "Types of colloids (sol, gel, emulsion, aerosol, foam)",
        "Coagulation & electrophoresis",
        "Tyndall effect & Brownian motion"
      ],
      "extraFormulas": [
        {
          "label": "Sulphur Sol Chemistry",
          "expr": "H₂S + 2HNO₃ → S(sol) + 2NO₂↑ + 2H₂O"
        }
      ],
      "deepNotes": [
        "Colloids consist of two phases: Dispersed Phase (solute-like) and Dispersion Medium (solvent-like). Examples: Fog = liquid in gas (aerosol); Milk = liquid in liquid (emulsion); Cheese/Jelly = liquid in solid (gel); Smoke = solid in gas.",
        "Brownian motion (random zig-zag motion from bombardment by medium molecules) keeps colloidal particles from settling under gravity."
      ],
      "traps": [
        "Do NOT write 'homogeneous' for colloids! Colloids are strictly heterogeneous two-phase systems."
      ],
      "viva": [
        {
          "q": "Why does sunlight streaming through a dusty room or dense forest canopy become visible?",
          "a": "Tyndall effect — tiny suspended dust/mist particles scatter the light beam."
        }
      ]
    }
  },
  {
    "id": 14,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Separate Immiscible Liquids",
    "title": "Separate Two Immiscible Liquids",
    "aim": "To study the process of separation of a mixture of two immiscible liquids.",
    "simType": "separating_funnel",
    "simConfig": {
      "lower": {
        "name": "Water",
        "density": 1.0,
        "color": "#60a5fa"
      },
      "upper": {
        "name": "Kerosene Oil",
        "density": 0.81,
        "color": "#fde047"
      }
    },
    "theory": [
      "Two immiscible liquids (which do not dissolve in each other) form separate layers based on their densities when left undisturbed.",
      "The less dense liquid floats on top of the denser liquid, allowing separation using a separating funnel."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "sep_funnel",
        "label": "Separating funnel (250 mL) with stop-cock",
        "kind": "apparatus"
      },
      {
        "id": "beakers",
        "label": "Two beakers (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "water",
        "label": "Water",
        "kind": "chemical"
      },
      {
        "id": "kerosene",
        "label": "Kerosene oil",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Clamp separating funnel upright on stand (stop-cock closed)",
        "requires": "sep_funnel"
      },
      {
        "id": "c2",
        "text": "Place empty collection beakers beneath the funnel",
        "requires": "beakers"
      },
      {
        "id": "c3",
        "text": "Add water + kerosene mixture into funnel",
        "requires": "water"
      },
      {
        "id": "c4",
        "text": "Verify kerosene floats cleanly over water layer",
        "requires": "kerosene"
      }
    ],
    "procedure": [
      "Pour the mixture of water and kerosene into the separating funnel (stop-cock closed).",
      "Let it stand undisturbed until two distinct layers form (kerosene on top, water below).",
      "Remove the top lid/stopper so air pressure lets liquid drain smoothly.",
      "Open the stop-cock carefully and drain the lower water layer into Beaker 1. Close just at the junction (discard the thin junction interface for purity).",
      "Collect the upper kerosene layer into Beaker 2."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "upper_layer",
          "label": "Upper (less dense) layer",
          "options": [
            "Kerosene oil",
            "Water"
          ],
          "answer": "Kerosene oil"
        },
        {
          "id": "lower_layer",
          "label": "Lower (denser) layer",
          "options": [
            "Water",
            "Kerosene oil"
          ],
          "answer": "Water"
        },
        {
          "id": "mix_type",
          "label": "Nature of water-kerosene mixture",
          "options": [
            "Heterogeneous",
            "Homogeneous"
          ],
          "answer": "Heterogeneous"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Water and kerosene are immiscible liquids that separate cleanly into two layers due to density difference and can be separated using a separating funnel."
    ],
    "precautions": [
      "Remove the top lid/stopper before opening the stop-cock.",
      "Close the stop-cock carefully right at the junction; discard the small interface portion to obtain pure components."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Always remove the lid while opening the stop-cock so atmospheric pressure can push the lower layer out smoothly.",
      "Discard a small volume at the junction of the two layers for maximum purity."
    ],
    "applications": [
      "Extracting oil from water mixtures.",
      "Separating molten slag from iron in blast furnaces."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Arrange kerosene and water in increasing order of their densities.",
        "a": "Kerosene (~0.81 g/mL) < Water (~1.0 g/mL)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What technique could you use if a separating funnel is unavailable?",
        "a": "Let the mixture settle in a beaker/bottle, then carefully decant the upper oil layer or draw it out with a dropper/pipette."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Is the mixture heterogeneous or homogeneous?",
        "a": "Heterogeneous, because the two liquids form distinct visible layers."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which has higher density: sea water or pure water?",
        "a": "Sea water, because dissolved salts increase mass per unit volume."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How can you verify that the lower layer is water?",
        "a": "Drain a few drops onto anhydrous CuSO₄ (white → blue), or check if it mixes completely with extra water (unlike kerosene), or test if a drop dissolves salt."
      }
    ],
    "examGuide": {
      "topics": [
        "Polar vs non-polar intermolecular forces",
        "Density ordering",
        "Hydrophobic vs hydrophilic"
      ],
      "extraFormulas": [
        {
          "label": "Layer Order Rule",
          "expr": "Denser liquid ALWAYS settles at the bottom"
        }
      ],
      "deepNotes": [
        "Like dissolves like: Water is POLAR (hydrogen bonding); kerosene/oil/CCl₄ are NON-POLAR (weak van der Waals forces) — that is why they are immiscible.",
        "Watch out! Not all organic liquids float on water — carbon tetrachloride (CCl₄, ρ ≈ 1.59 g/mL) and chloroform (ρ ≈ 1.49 g/mL) are denser than water, so they form the BOTTOM layer!"
      ],
      "traps": [
        "Forgetting to remove the top glass stopper creates a partial vacuum above the liquid and stops draining."
      ],
      "viva": [
        {
          "q": "Water and CCl₄ are shaken in a separating funnel. Which layer drains out first?",
          "a": "CCl₄ drains first because its density (1.59 g/mL) is greater than water's (1.0 g/mL)."
        }
      ]
    }
  },
  {
    "id": 15,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Simple Distillation (Acetone+Water)",
    "title": "Separate Miscible Liquids by Simple Distillation",
    "aim": "To separate a mixture of two miscible liquids by simple distillation.",
    "simType": "distillation",
    "simConfig": {
      "comp1": {
        "name": "Acetone",
        "bp": 56
      },
      "comp2": {
        "name": "Water",
        "bp": 100
      }
    },
    "theory": [
      "Two miscible liquids whose boiling points differ by at least 25 K (25 °C) can be separated by simple distillation without decomposing.",
      "The liquid with the lower boiling point vapourises first, passes through a water-cooled condenser, and collects as pure distillate before the higher-boiling liquid starts distilling."
    ],
    "formulas": [
      {
        "label": "Condition for Simple Distillation",
        "expr": "Δ(Boiling Point) ≥ 25 K"
      },
      {
        "label": "Acetone vs Water",
        "expr": "56 °C (329 K)  vs  100 °C (373 K)  → ΔT = 44 K"
      }
    ],
    "materials": [
      {
        "id": "mix",
        "label": "Mixture: 50 mL Acetone + 50 mL Water",
        "kind": "chemical"
      },
      {
        "id": "rb_flask",
        "label": "Round bottom (distillation) flask (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "condenser",
        "label": "Water condenser + clamps",
        "kind": "apparatus"
      },
      {
        "id": "thermometer",
        "label": "Thermometer (−10 °C to 110 °C) + cork",
        "kind": "apparatus"
      },
      {
        "id": "beakers",
        "label": "Two beakers (250 mL) + cylinder",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Burner + tripod stand + wire gauze",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place tripod, wire gauze & burner",
        "requires": "burner"
      },
      {
        "id": "c2",
        "text": "Clamp distillation flask (250 mL) above wire gauze",
        "requires": "rb_flask"
      },
      {
        "id": "c3",
        "text": "Pour 50 mL acetone + 50 mL water mixture",
        "requires": "mix"
      },
      {
        "id": "c4",
        "text": "Fit thermometer in cork at flask neck",
        "requires": "thermometer"
      },
      {
        "id": "c5",
        "text": "Connect water condenser (cold water IN bottom, hot OUT top)",
        "requires": "condenser"
      },
      {
        "id": "c6",
        "text": "Place collection beaker at condenser outlet",
        "requires": "beakers"
      }
    ],
    "procedure": [
      "Pour 50 mL water + 50 mL acetone into the round bottom distillation flask.",
      "Assemble the flask, thermometer, water condenser (cold water entering from lower inlet), and receiver beaker.",
      "Heat the mixture slowly and watch the temperature rise steadily.",
      "At ~56 °C, temperature holds steady as acetone vapours condense and drip into Beaker 1.",
      "Discard the brief intermediate transition fraction, then switch to Beaker 2 and watch temperature plateau at 100 °C as water distils."
    ],
    "observations": {
      "numeric": [
        {
          "id": "bp1",
          "label": "Distillation temp — Component I (Acetone)",
          "unit": "°C",
          "placeholder": "56",
          "sample": 56
        },
        {
          "id": "bp2",
          "label": "Distillation temp — Component II (Water)",
          "unit": "°C",
          "placeholder": "100",
          "sample": 100
        }
      ],
      "calculations": [
        {
          "id": "delta_bp",
          "label": "Boiling point difference (ΔT)",
          "unit": "°C / K",
          "formula": "bp2 - bp1"
        }
      ],
      "qualitative": [
        {
          "id": "first_comp",
          "label": "Component distilled first",
          "options": [
            "Acetone (lower b.p.)",
            "Water (higher b.p.)"
          ],
          "answer": "Acetone (lower b.p.)"
        }
      ]
    },
    "results": [
      "Acetone (b.p. ≈ {bp1} °C) distils over first, followed by water (b.p. ≈ {bp2} °C); boiling point difference ΔT = {delta_bp} K.",
      "Higher boiling point reflects stronger intermolecular forces of attraction between liquid particles."
    ],
    "precautions": [
      "Heat gently and avoid open flames near acetone vapour (acetone is flammable).",
      "Circulate cold water entering from the lower end of the condenser and exiting the upper end.",
      "Reject the intermediate fraction between the two plateaus."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Reject the intermediate fraction as it may contain both components.",
      "An integrated distillation apparatus may replace separate flask + condenser.",
      "Distillation can stop once acetone is collected — water remains in the flask.",
      "Discuss the difference between bottled mineral water and distilled water with students."
    ],
    "applications": [
      "Producing pure distilled water from tap or sea water.",
      "Separating acetone and other industrial solvents."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Arrange acetone and water in increasing order of (i) intermolecular attraction, and (ii) density.",
        "a": "(i) Force of attraction: Acetone < Water (since water boils much higher). (ii) Density: Acetone (~0.79 g/mL) < Water (~1.0 g/mL)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Can methanol (61 °C) and ethanol (78 °C) be separated by simple distillation? Explain.",
        "a": "No. Their boiling point difference is only 17 °C (17 K), which is less than 25 K. Fractional distillation is required instead."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Suggest a technique to obtain pure, salt-free (distilled) water from tap water.",
        "a": "Simple distillation (heat tap water to steam and condense it; salts stay behind)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the natural process that yields distilled water in nature?",
        "a": "The water cycle (evaporation of ocean/surface water followed by condensation into rain clouds and precipitation)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the utility of acetone in daily life?",
        "a": "Used widely as nail polish remover, paint/varnish thinner, industrial solvent, and lab glassware cleaner."
      }
    ],
    "examGuide": {
      "topics": [
        "Simple vs Fractional distillation",
        "Counter-current cooling in Liebig condenser",
        "Azeotropes / ΔT < 25 K rule"
      ],
      "extraFormulas": [
        {
          "label": "Rule of Thumb",
          "expr": "ΔT ≥ 25 K → Simple  |  ΔT < 25 K → Fractional Distillation"
        }
      ],
      "deepNotes": [
        "Why does cold water enter the BOTTOM of the condenser and exit the TOP? Counter-current flow keeps the coldest jacket water meeting the coolest condensed liquid and prevents trapped air pockets, giving maximum cooling efficiency!",
        "Adding small boiling chips (porcelain pieces) inside the flask prevents violent 'bumping' (superheating)."
      ],
      "traps": [
        "Methanol (61 °C) + Ethanol (78 °C) differ by only 17 K → cannot be separated cleanly by simple distillation; use a fractionating column with glass beads."
      ],
      "viva": [
        {
          "q": "Which industrial process separates liquid air into N₂, O₂, and Ar?",
          "a": "Fractional distillation of liquid air (boiling points: N₂ −196 °C, Ar −186 °C, O₂ −183 °C)."
        }
      ]
    }
  },
  {
    "id": 16,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Mixture vs Compound (Fe & S)",
    "title": "Differentiate Between a Mixture and a Pure Compound",
    "aim": "To differentiate between a mixture (iron filings + sulphur) and a pure compound (iron sulphide, FeS).",
    "simType": "mixture_compound",
    "simConfig": {
      "massFe": 5.6,
      "massS": 3.2
    },
    "theory": [
      "In a mixture, components are merely physically combined in any ratio and retain their individual properties.",
      "In a compound, elements chemically combine in a fixed ratio (Fe : S = 5.6 g : 3.2 g = 7 : 4) and lose their individual properties, forming a brand new substance (FeS)."
    ],
    "formulas": [
      {
        "label": "Formation of Compound",
        "expr": "Fe(s) + S(s)  —(heat)→  FeS(s) [Black Iron Sulphide]"
      },
      {
        "label": "Mixture + Acid",
        "expr": "2Fe + 6HCl → 2FeCl₃ + 3H₂(g) [pop sound]"
      },
      {
        "label": "Compound + Acid",
        "expr": "2FeS + 2HCl → 2FeCl₂ + H₂S(g) [blackens lead acetate]"
      }
    ],
    "materials": [
      {
        "id": "fe_s",
        "label": "Iron filings (5.6 g) & Sulphur powder (3.2 g)",
        "kind": "chemical"
      },
      {
        "id": "acids",
        "label": "Dil. HCl (or H₂SO₄) & Lead acetate paper",
        "kind": "chemical"
      },
      {
        "id": "cs2",
        "label": "Carbon disulphide (CS₂) solvent",
        "kind": "chemical"
      },
      {
        "id": "magnet",
        "label": "Bar magnet",
        "kind": "apparatus"
      },
      {
        "id": "china_dish",
        "label": "China dish + tripod + burner + wire gauze",
        "kind": "apparatus"
      },
      {
        "id": "mortar",
        "label": "Mortar and pestle + glass rod + test tubes",
        "kind": "apparatus"
      },
      {
        "id": "splinter",
        "label": "Burning splinter / candle",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Prepare Mixture A: 5.6 g Fe filings + 3.2 g S powder",
        "requires": "fe_s"
      },
      {
        "id": "c2",
        "text": "Set up china dish & burner to heat half into black FeS (B)",
        "requires": "china_dish"
      },
      {
        "id": "c3",
        "text": "Keep mortar & pestle to grind cooled black FeS",
        "requires": "mortar"
      },
      {
        "id": "c4",
        "text": "Keep bar magnet ready for Magnet Test",
        "requires": "magnet"
      },
      {
        "id": "c5",
        "text": "Keep dil. HCl, burning splinter & lead acetate paper ready",
        "requires": "acids"
      },
      {
        "id": "c6",
        "text": "Keep CS₂ solvent AWAY from flame for Solubility Test",
        "requires": "cs2"
      }
    ],
    "procedure": [
      "Mix 5.6 g iron filings and 3.2 g sulphur powder thoroughly in a beaker — label Sample A (Mixture).",
      "Heat half of A in a china dish with constant stirring until a glowing black mass forms. Cool, grind in mortar and pestle, label Sample B (Compound FeS).",
      "Test 1 — Magnet Test: Pass a bar magnet over both A and B.",
      "Test 2 — Gas Test: Add 5 mL dil. HCl to A and B separately. Test evolved gas with (a) burning splinter and (b) wet lead acetate filter paper.",
      "Test 3 — Solubility Test (away from flame!): Shake a pinch of A and B in 5 mL carbon disulphide (CS₂) and filter."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "mag_a",
          "label": "Magnet Test — Sample A (Mixture)",
          "options": [
            "Iron filings stick to magnet",
            "No attraction"
          ],
          "answer": "Iron filings stick to magnet"
        },
        {
          "id": "mag_b",
          "label": "Magnet Test — Sample B (FeS)",
          "options": [
            "No attraction",
            "Sticks strongly"
          ],
          "answer": "No attraction"
        },
        {
          "id": "gas_a",
          "label": "Dil. HCl Gas Test — Sample A",
          "options": [
            "Colourless H₂ burns with pop sound",
            "Rotten-egg H₂S blackens lead acetate"
          ],
          "answer": "Colourless H₂ burns with pop sound"
        },
        {
          "id": "gas_b",
          "label": "Dil. HCl Gas Test — Sample B",
          "options": [
            "Rotten-egg H₂S turns lead acetate black",
            "Burns with pop sound"
          ],
          "answer": "Rotten-egg H₂S turns lead acetate black"
        },
        {
          "id": "cs2_a",
          "label": "CS₂ Solubility — Sample A",
          "options": [
            "Yellow sulphur dissolves; iron remains",
            "Completely insoluble"
          ],
          "answer": "Yellow sulphur dissolves; iron remains"
        },
        {
          "id": "cs2_b",
          "label": "CS₂ Solubility — Sample B",
          "options": [
            "Insoluble in CS₂",
            "Dissolves completely"
          ],
          "answer": "Insoluble in CS₂"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Sample A (mixture) retains individual properties of iron (magnetic, releases H₂ with acid) and sulphur (soluble in CS₂).",
      "Sample B (compound FeS) shows completely new properties: non-magnetic, insoluble in CS₂, and releases H₂S gas with dilute acid (blackening lead acetate paper)."
    ],
    "precautions": [
      "Do not inhale hydrogen sulphide (H₂S) gas — it is poisonous.",
      "Carbon disulphide (CS₂) is highly inflammable — keep it strictly away from flame."
    ],
    "sourcesOfError": [
      "Excess iron filings (improper stoichiometry) cause the heated product to still show slight magnetic attraction."
    ],
    "teacherNotes": [
      "Pre-measure 5.6 g Fe filings and 3.2 g S powder to maintain exact stoichiometry (56:32 = 7:4).",
      "Fe + HCl is exothermic and evolves H₂ (pop sound). FeS + HCl evolves H₂S which forms shiny black PbS on lead acetate paper.",
      "Equations: (CH₃COO)₂Pb + H₂S → PbS (black) + 2CH₃COOH."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "How would you test that a mixture of NH₄Cl and CuSO₄ gives tests for NH₄⁺, Cl⁻, Cu²⁺ and SO₄²⁻ ions?",
        "a": "Dissolve in water: (1) NH₄⁺: warm with NaOH → NH₃ gas (turns red litmus blue / HCl dense white fumes). (2) Cl⁻: AgNO₃ gives white curdy precipitate soluble in NH₄OH. (3) Cu²⁺: blue colour / NH₄OH gives deep blue complex. (4) SO₄²⁻: BaCl₂ gives white precipitate insoluble in dil. HCl."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which is more appropriate and why: (i) Air is an oxidising agent, or (ii) Oxygen of the air is an oxidising agent?",
        "a": "(ii) Oxygen of the air is an oxidising agent — air is a mixture of gases (mostly inert N₂). Only the O₂ component actively performs oxidation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why does brass react with dil. HCl and corrode in rainy season to form CuCO₃·Cu(OH)₂?",
        "a": "Brass is a mixture (alloy) of copper and zinc, so both retain their chemical properties: zinc reacts with dil. HCl to liberate H₂, and copper slowly reacts with moist CO₂/O₂ to form green basic copper carbonate."
      }
    ],
    "examGuide": {
      "topics": [
        "Law of Definite Proportions",
        "Stoichiometry calculation (56:32 = 7:4)",
        "Exothermic synthesis",
        "H₂ vs H₂S lab tests"
      ],
      "extraFormulas": [
        {
          "label": "Fixed Mass Ratio (FeS)",
          "expr": "Fe : S = 56 : 32 = 7 : 4  (e.g. 5.6 g : 3.2 g)"
        }
      ],
      "deepNotes": [
        "FeS follows the Law of Constant Proportions: 56 g Fe reacts with exactly 32 g S (atomic weights!). If you mix 10 g Fe with 3.2 g S and heat, 4.4 g Fe stays UNREACTED — so the product still attracts a magnet!",
        "Remember gas tests: H₂ (colourless, odourless) burns with a POP sound. H₂S (rotten egg smell, poisonous) turns moist lead acetate paper shiny BLACK (PbS)."
      ],
      "traps": [
        "A mixture has a variable melting point and components separate physically; a pure compound has a sharp fixed melting/boiling point and separates only chemically."
      ],
      "viva": [
        {
          "q": "If 7 g iron reacts with 10 g sulphur, how much FeS is formed and what remains unused?",
          "a": "7 g Fe reacts with exactly 4 g S to form 11 g FeS; 6 g S remains unreacted!"
        }
      ]
    }
  },
  {
    "id": 17,
    "unit": 1,
    "unitName": "Materials",
    "subject": "Chemistry",
    "book": "9c",
    "shortTitle": "Law of Conservation of Mass",
    "title": "Verify Law of Conservation of Mass",
    "aim": "To verify the law of conservation of mass in a chemical reaction.",
    "simType": "conservation_mass",
    "simConfig": {
      "beakerMass": 112.0,
      "waterEach": 100.0,
      "bacl2Mass": 7.2,
      "na2so4Mass": 16.1
    },
    "theory": [
      "The law of conservation of mass states that mass is neither created nor destroyed during a chemical reaction — total mass of reactants equals total mass of products.",
      "A precipitation reaction between aqueous barium chloride and sodium sulphate produces a visible white precipitate of barium sulphate with no escaping gas, making it ideal to verify this law."
    ],
    "formulas": [
      {
        "label": "Precipitation Reaction",
        "expr": "BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ [white ppt] + 2NaCl(aq)"
      },
      {
        "label": "Ionic Equation",
        "expr": "Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)↓"
      },
      {
        "label": "Reactant Total Mass",
        "expr": "(100 + 7.2) + (100 + 16.1) = 107.2 + 116.1 = 223.3 g"
      }
    ],
    "materials": [
      {
        "id": "bacl2",
        "label": "Barium chloride (BaCl₂·2H₂O — 7.2 g)",
        "kind": "chemical"
      },
      {
        "id": "na2so4",
        "label": "Sodium sulphate (Na₂SO₄·10H₂O — 16.1 g)",
        "kind": "chemical"
      },
      {
        "id": "dist_water",
        "label": "Distilled water (2 × 100 mL)",
        "kind": "chemical"
      },
      {
        "id": "beakers_sm",
        "label": "Two beakers (150 mL) + One beaker (250 mL)",
        "kind": "apparatus"
      },
      {
        "id": "phys_bal",
        "label": "Physical balance + 2 watch glasses",
        "kind": "apparatus"
      },
      {
        "id": "spring_bal",
        "label": "Spring balance (0–500 g) + polythene bag",
        "kind": "apparatus"
      },
      {
        "id": "stirrer",
        "label": "Glass stirrer",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Prepare 100 mL distilled water in each of two 150 mL beakers",
        "requires": "beakers_sm"
      },
      {
        "id": "c2",
        "text": "Weigh 7.2 g BaCl₂·2H₂O & dissolve in beaker 1",
        "requires": "bacl2"
      },
      {
        "id": "c3",
        "text": "Weigh 16.1 g Na₂SO₄·10H₂O & dissolve in beaker 2",
        "requires": "na2so4"
      },
      {
        "id": "c4",
        "text": "Verify spring balance pointer is at zero mark vertically",
        "requires": "spring_bal"
      },
      {
        "id": "c5",
        "text": "Keep glass stirrer ready for slow mixing",
        "requires": "stirrer"
      }
    ],
    "procedure": [
      "Prepare Solution 1: 7.2 g BaCl₂·2H₂O in 100 mL distilled water (= 107.2 g).",
      "Prepare Solution 2: 16.1 g Na₂SO₄·10H₂O in 100 mL distilled water (= 116.1 g). Total reactants = 223.3 g.",
      "Weigh the empty dry 250 mL beaker using the spring balance and polythene bag (m₁).",
      "Calculate initial total mass m₂ = m₁ + 223.3 g.",
      "Slowly pour both solutions into the 250 mL beaker while stirring constantly. Observe the thick white BaSO₄ precipitate forming.",
      "Re-weigh the 250 mL beaker with reaction products (m₃) and compare m₂ with m₃."
    ],
    "observations": {
      "numeric": [
        {
          "id": "m1",
          "label": "Empty 250 mL beaker (m₁)",
          "unit": "g",
          "placeholder": "112",
          "sample": 112
        },
        {
          "id": "m_react",
          "label": "Total mass of reactant solutions",
          "unit": "g",
          "placeholder": "223.3",
          "sample": 223.3
        },
        {
          "id": "m3",
          "label": "Final mass after precipitation (m₃)",
          "unit": "g",
          "placeholder": "335.3",
          "sample": 335.3
        }
      ],
      "calculations": [
        {
          "id": "m2",
          "label": "Initial total mass m₂ = m₁ + reactants",
          "unit": "g",
          "formula": "m1 + m_react"
        },
        {
          "id": "diff",
          "label": "Difference |m₃ − m₂|",
          "unit": "g",
          "formula": "Math.abs(m3 - (m1 + m_react))"
        }
      ],
      "qualitative": [
        {
          "id": "ppt",
          "label": "Visible change on mixing",
          "options": [
            "White precipitate of BaSO₄ formed",
            "Gas bubbles evolved violently",
            "No change"
          ],
          "answer": "White precipitate of BaSO₄ formed"
        }
      ]
    },
    "results": [
      "Initial mass before reaction (m₂ = {m2} g) equals final mass after reaction (m₃ = {m3} g), difference = {diff} g.",
      "Since m₂ = m₃ within experimental limits, the Law of Conservation of Mass stands verified."
    ],
    "precautions": [
      "Hold the spring balance vertically and check the zero mark before use.",
      "Record readings only after the pointer comes to rest.",
      "Mix BaCl₂ and Na₂SO₄ solutions slowly with constant stirring so nothing spills."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Supervise students carefully when using the physical balance.",
      "Pre-weighed packets of BaCl₂ (7.2 g) and Na₂SO₄ (16.1 g) save class time so students focus on reaction dynamics."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Are the initial mass (m₂) and final mass (m₃) of the reaction mixture the same?",
        "a": "Yes, within experimental limits m₂ = m₃, confirming no mass is lost or gained during precipitation."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What other precipitation reactions can conveniently verify this law in the lab?",
        "a": "AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ (white) + NaNO₃(aq); or Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ (yellow) + 2KNO₃(aq); or CuSO₄(aq) + Na₂CO₃(aq) → CuCO₃(s)↓ + Na₂SO₄(aq)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How can the law be verified using a combination reaction? Suggest a procedure.",
        "a": "Place a known mass of phosphorus (or copper filings) in a sealed, air-tight flask and weigh it. Heat to initiate combination (e.g., 2Cu + O₂ → 2CuO), cool completely without opening, and re-weigh — total mass remains identical."
      }
    ],
    "examGuide": {
      "topics": [
        "Lavoisier's Law of Conservation of Mass",
        "Open vs closed system error",
        "Nuclear exception (E = Δmc²)"
      ],
      "extraFormulas": [
        {
          "label": "Mass Conservation",
          "expr": "Σ m(reactants) = Σ m(products)   (closed system)"
        },
        {
          "label": "Einstein's Note (advanced)",
          "expr": "E = Δm c²  (chemical Δm is ~10⁻¹¹ g, undetectable!)"
        }
      ],
      "deepNotes": [
        "If a gas escapes (e.g., CaCO₃ + HCl → CO₂↑ in an OPEN beaker), mass appears to decrease — NOT because the law fails, but because the escaping gas wasn't weighed! Always use a sealed/closed flask when gas forms.",
        "Conversely, burning magnesium ribbon in air appears to GAIN mass because O₂ from air combines with Mg (2Mg + O₂ → 2MgO)."
      ],
      "traps": [
        "Always verify the state symbols: (s), (l), (aq) stay in the beaker; (g) escapes unless sealed!"
      ],
      "viva": [
        {
          "q": "Does mass change during a chemical reaction according to relativity?",
          "a": "Technically by an impossibly tiny amount Δm = ΔE/c² (~10⁻¹¹ g for typical lab reactions), completely negligible in chemistry."
        }
      ]
    }
  },
  {
    "id": 18,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Onion Peel Cells",
    "title": "Stained Temporary Mount of Onion Peel",
    "aim": "To prepare a stained, temporary mount of onion peel and to study its cells.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "onion_peel",
          "label": "Stained Onion Epidermal Peel",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ],
      "stain": "Methylene blue / Safranin"
    },
    "theory": [
      "All living organisms are composed of cells; new cells arise from pre-existing cells. The cell is the structural and functional unit of life.",
      "Plant cells possess an outermost rigid cell wall beneath which lies the cell membrane enclosing cytoplasm, cell organelles, a large central vacuole, and a nucleus."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "onion",
        "label": "Onion bulb",
        "kind": "specimen"
      },
      {
        "id": "slides",
        "label": "Glass slides & cover slips",
        "kind": "apparatus"
      },
      {
        "id": "watch_glass",
        "label": "Two watch glasses + blotting paper",
        "kind": "apparatus"
      },
      {
        "id": "tools",
        "label": "Forceps, brush, needle & razor blade",
        "kind": "apparatus"
      },
      {
        "id": "stain",
        "label": "Methylene blue / safranin solution",
        "kind": "chemical"
      },
      {
        "id": "glycerine",
        "label": "Glycerine & water",
        "kind": "chemical"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place onion bulb ready to pull inner epidermal peel",
        "requires": "onion"
      },
      {
        "id": "c2",
        "text": "Set two watch glasses (one water, one dilute stain)",
        "requires": "watch_glass"
      },
      {
        "id": "c3",
        "text": "Keep forceps, brush, needle & razor blade ready",
        "requires": "tools"
      },
      {
        "id": "c4",
        "text": "Keep safranin / methylene blue stain ready",
        "requires": "stain"
      },
      {
        "id": "c5",
        "text": "Place clean slide, cover slip & glycerine drop",
        "requires": "glycerine"
      },
      {
        "id": "c6",
        "text": "Set compound microscope upright & focus illumination",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Break a fleshy scale leaf of an onion and pull out a thin membranous epidermal peel from its inner surface with forceps.",
      "Place the peel in a watch glass with water and cut into small rectangular pieces.",
      "Transfer peels to a watch glass containing 1–2 drops of methylene blue or safranin in water for ~3 minutes, then rinse in water to remove excess stain.",
      "Transfer a stained peel with a brush onto a drop of glycerine at the center of a clean slide.",
      "Slowly lower a cover slip using a needle to avoid trapping air bubbles; blot excess glycerine with blotting paper.",
      "Observe under the compound microscope — first in low power (10X), then high power (40X) — and capture an image."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured stained onion epidermal cells under compound microscope",
      "qualitative": [
        {
          "id": "shape",
          "label": "Shape of cells",
          "options": [
            "spherical",
            "oval",
            "rectangular",
            "square"
          ],
          "answer": "rectangular"
        },
        {
          "id": "arr",
          "label": "Arrangement of cells",
          "options": [
            "compact",
            "loose"
          ],
          "answer": "compact"
        },
        {
          "id": "ics",
          "label": "Inter-cellular spaces",
          "options": [
            "present",
            "absent"
          ],
          "answer": "absent"
        },
        {
          "id": "nuc",
          "label": "Nucleus",
          "options": [
            "present",
            "absent"
          ],
          "answer": "present"
        },
        {
          "id": "cw",
          "label": "Cell wall",
          "options": [
            "present",
            "absent"
          ],
          "answer": "present"
        },
        {
          "id": "stained",
          "label": "Stained portions of cell",
          "options": [
            "cell wall & nucleus (lightly cytoplasm)",
            "vacuole only"
          ],
          "answer": "cell wall & nucleus (lightly cytoplasm)"
        },
        {
          "id": "unstained",
          "label": "Unstained portion of cell",
          "options": [
            "vacuole",
            "cell wall",
            "nucleus"
          ],
          "answer": "vacuole"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Onion epidermal cells are rectangular, compactly arranged without intercellular spaces. Each has a distinct rigid cell wall, cell membrane, cytoplasm, a prominent nucleus pushed toward the periphery, and a large central vacuole."
    ],
    "precautions": [
      "Stain appropriately — rinse excess stain in water.",
      "Use a brush to transfer the delicate peel onto the slide.",
      "Lower the cover slip slowly with a needle to avoid air bubbles."
    ],
    "sourcesOfError": [],
    "teacherNotes": [],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What is the size of the nucleus in relation to the size of the onion cell?",
        "a": "The nucleus is relatively small and pushed toward the side/periphery because a large central vacuole occupies most of the cell volume."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Name the stained parts of the cell.",
        "a": "Cell wall and nucleus stain prominently (cytoplasm stains lightly); the large central vacuole remains largely unstained."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Pick the odd one out:",
        "options": [
          "(a) plastids",
          "(b) large vacuoles",
          "(c) cell wall",
          "(d) centrioles"
        ],
        "correct": 3,
        "a": "(d) centrioles — they are characteristic of animal cells, whereas plastids, large vacuoles, and cell walls are plant cell features."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Which of the following is a correctly labeled diagram of an onion peel cell?",
        "options": [
          "(a) Outer=Cell wall, Inner=Cell membrane, Small dot=Nucleus, Big cavity=Vacuole",
          "(b) Outer=Cell membrane, Inner=Cell wall, Dot=Vacuole, Cavity=Nucleus",
          "(c) Outer=Cell wall, Cavity=Nucleus, Dot=Cell membrane",
          "(d) Outer=Vacuole, Inner=Cell wall, Dot=Nucleus"
        ],
        "correct": 0,
        "a": "(a) Outermost boundary is the rigid Cell wall, immediately inside is the Cell membrane, the dark round body is the Nucleus, and the large central clear space is the Vacuole."
      }
    ],
    "examGuide": {
      "topics": [
        "Plant vs animal cell comparison",
        "Staining specificity (safranin vs methylene blue)",
        "Glycerine mounting function",
        "Turgor & central vacuole"
      ],
      "extraFormulas": [
        {
          "label": "Key Organelles",
          "expr": "Cellulose cell wall + Large central vacuole (tonoplast) + Peripheral nucleus"
        }
      ],
      "deepNotes": [
        "Why glycerine? Glycerine has a high boiling point (does NOT dry out/evaporate quickly like water) and a high refractive index (~1.47), making the slide crisp and long-lasting.",
        "Safranin stains lignified walls, nuclei, and cell walls red/pink; methylene blue stains nuclei and acidic nucleic acids deep blue."
      ],
      "traps": [
        "Why does onion peel lack chloroplasts? Onion bulb grows UNDERGROUND in darkness — it stores food rather than performing photosynthesis!"
      ],
      "viva": [
        {
          "q": "Why should we lower the cover slip at a 45° angle with a needle?",
          "a": "So air gets pushed gently ahead of the advancing liquid edge instead of trapping round dark-rimmed air bubbles."
        }
      ]
    }
  },
  {
    "id": 19,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Human Cheek Cells",
    "title": "Temporary Mount of Human Cheek Epithelial Cells",
    "aim": "To prepare a temporary mount of human cheek epithelial cells, and to study its characteristics.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "cheek_cells",
          "label": "Methylene-Blue Stained Cheek Epithelial Cells",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ]
    },
    "theory": [
      "All animal bodies, including humans, are made of cells. Unlike plant cells, animal cells lack a cell wall — their outermost boundary is the plasma (cell) membrane.",
      "The cell membrane encloses cytoplasm, a nucleus, and cell organelles. Epithelial tissue forms the outer covering of most organs and body cavities."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "stain",
        "label": "Methylene blue stain",
        "kind": "chemical"
      },
      {
        "id": "glycerine",
        "label": "Glycerine",
        "kind": "chemical"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      },
      {
        "id": "slides",
        "label": "Slide, cover slip & blotting paper",
        "kind": "apparatus"
      },
      {
        "id": "tools",
        "label": "Clean spatula / toothpick, brush & needle",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Keep clean glass slide & cover slip ready",
        "requires": "slides"
      },
      {
        "id": "c2",
        "text": "Keep clean spatula / toothpick & needle ready",
        "requires": "tools"
      },
      {
        "id": "c3",
        "text": "Keep methylene blue stain ready",
        "requires": "stain"
      },
      {
        "id": "c4",
        "text": "Keep glycerine ready to mount without drying",
        "requires": "glycerine"
      },
      {
        "id": "c5",
        "text": "Prepare compound microscope on bench",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Rinse your mouth thoroughly with fresh water.",
      "Gently scrape the inner side of your cheek using a clean spatula or flat toothpick.",
      "Transfer the scraped material into a drop of water on a clean slide and spread it uniformly with a needle.",
      "Add a drop of methylene blue stain. After ~3 minutes, add a drop of glycerine.",
      "Lower a cover slip gently avoiding air bubbles; blot excess glycerine with blotting paper.",
      "Examine under low power (10X), then high power (40X), and capture a microscope image."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured human cheek epithelial cells under compound microscope",
      "qualitative": [
        {
          "id": "shape",
          "label": "Shape of cells",
          "options": [
            "Polygonal / irregular flat",
            "Rectangular bricks",
            "Long cylindrical"
          ],
          "answer": "Polygonal / irregular flat"
        },
        {
          "id": "arr",
          "label": "Arrangement",
          "options": [
            "Compact continuous layer",
            "Scattered far apart"
          ],
          "answer": "Compact continuous layer"
        },
        {
          "id": "ics",
          "label": "Intercellular spaces",
          "options": [
            "Absent / negligible",
            "Very large"
          ],
          "answer": "Absent / negligible"
        },
        {
          "id": "cw",
          "label": "Cell wall",
          "options": [
            "present",
            "absent"
          ],
          "answer": "absent"
        },
        {
          "id": "cm",
          "label": "Cell membrane",
          "options": [
            "present",
            "absent"
          ],
          "answer": "present"
        },
        {
          "id": "contents",
          "label": "Cell contents visible",
          "options": [
            "Dense cytoplasm & prominent central nucleus",
            "Chloroplasts & cell wall"
          ],
          "answer": "Dense cytoplasm & prominent central nucleus"
        },
        {
          "id": "vac",
          "label": "Vacuoles",
          "options": [
            "Small / absent",
            "Single huge central vacuole"
          ],
          "answer": "Small / absent"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Human cheek epithelial cells are small, flat, polygonal, and compactly arranged without intercellular spaces. They have NO cell wall — only a cell membrane enclosing cytoplasm and a distinct darkly stained nucleus."
    ],
    "precautions": [
      "Scrape the inner cheek gently to prevent injury.",
      "Spread the material into a thin, uniform layer.",
      "Avoid over-staining or under-staining.",
      "Avoid trapping air bubbles beneath the cover slip."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "In temporary cheek-cell preparations, smaller cytoplasmic organelles are not visible because they are too tiny and are not stained by methylene blue."
    ],
    "applications": [],
    "questions": [
      {
        "type": "mcq",
        "source": "end",
        "q": "Arrange in correct sequence: (i) drop of glycerine, (ii) scraping inner cheek, (iii) adding methylene blue, (iv) placing cover slip.",
        "options": [
          "(a) i, ii, iii, iv",
          "(b) ii, i, iv, iii",
          "(c) iv, ii, iii, i",
          "(d) ii, iii, i, iv"
        ],
        "correct": 3,
        "a": "(d) ii, iii, i, iv — scrape → stain with methylene blue → add glycerine → lower cover slip."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Which one of the following is absent in animal cells?",
        "options": [
          "(a) Cell membrane",
          "(b) Nucleolus",
          "(c) Cell wall",
          "(d) Cytoplasm"
        ],
        "correct": 2,
        "a": "(c) Cell wall — animal cells lack a cell wall."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Cheek epithelial cells are an example of:",
        "options": [
          "(a) squamous epithelial cells",
          "(b) cuboidal epithelial cells",
          "(c) columnar epithelial cells",
          "(d) all of these"
        ],
        "correct": 0,
        "a": "(a) squamous epithelial cells — thin, flat tile-like cells."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why are cheek epithelial cells always moist?",
        "a": "Because they line the inner oral cavity, which is continuously bathed in saliva secreted by salivary glands to keep tissues lubricated and aid chewing/digestion."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Name two structures visible in cheek cells only under very high magnification (e.g., electron microscope).",
        "a": "Mitochondria, Golgi apparatus, endoplasmic reticulum (ER), ribosomes, or lysosomes."
      }
    ],
    "examGuide": {
      "topics": [
        "Squamous epithelium structure & function",
        "Plant vs animal cell table",
        "Why stain animal cells"
      ],
      "extraFormulas": [
        {
          "label": "Animal Cell Marker",
          "expr": "NO cell wall · NO plastids · Has centrioles · Central nucleus"
        }
      ],
      "deepNotes": [
        "Human cheek cells are stratified squamous epithelial cells — flat, thin, scale-like cells protecting the inner oral lining from abrasion during chewing.",
        "Without methylene blue, cheek cells are almost transparent and invisible under bright-field microscopy because cytoplasm lacks pigments and thick walls."
      ],
      "traps": [
        "Check the book MCQ trap: Cheek cells do NOT have a cell wall — outer boundary is plasma membrane!"
      ],
      "viva": [
        {
          "q": "Why do we rinse the mouth before scraping cheek cells?",
          "a": "To wash away food debris and loose bacteria so the slide shows clean epithelial cells."
        }
      ]
    }
  },
  {
    "id": 20,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Osmosis in De-shelled Eggs",
    "title": "Study the Phenomenon of Osmosis",
    "aim": "To study the phenomenon of osmosis.",
    "simType": "osmosis_egg",
    "simConfig": {
      "durationHours": 4
    },
    "theory": [
      "The plasma (cell) membrane is selectively permeable — it allows solvent (water) molecules and only selected solute molecules to pass through.",
      "Osmosis is the movement of water/solvent molecules from a region of higher water concentration to lower water concentration across a selectively permeable membrane.",
      "Endosmosis occurs in a hypotonic solution (water enters the cell, swelling it). Exosmosis occurs in a hypertonic solution (water exits the cell, shrinking it)."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "eggs",
        "label": "Two raw eggs",
        "kind": "specimen"
      },
      {
        "id": "hcl",
        "label": "Dilute HCl (to dissolve shell)",
        "kind": "chemical"
      },
      {
        "id": "salt_soln",
        "label": "25% salt (or sugar) solution",
        "kind": "chemical"
      },
      {
        "id": "water",
        "label": "Pure water",
        "kind": "chemical"
      },
      {
        "id": "beakers",
        "label": "Beakers & petri dishes",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place two raw eggs into separate beakers",
        "requires": "eggs"
      },
      {
        "id": "c2",
        "text": "Add dil. HCl to dissolve calcium carbonate egg shells",
        "requires": "hcl"
      },
      {
        "id": "c3",
        "text": "Keep pure water ready for Egg 1 beaker (hypotonic)",
        "requires": "water"
      },
      {
        "id": "c4",
        "text": "Keep 25% salt/sugar solution for Egg 2 beaker (hypertonic)",
        "requires": "salt_soln"
      }
    ],
    "procedure": [
      "Place two raw eggs in separate beakers containing dilute HCl to dissolve their hard calcium shells gently, exposing the intact elastic egg membrane.",
      "Drain acid carefully and wash the de-shelled eggs repeatedly with water until all traces of acid are gone.",
      "Fill Beaker 1 with pure water (hypotonic) and Beaker 2 with 25% salt/sugar solution (hypertonic).",
      "Leave undisturbed for about 4 hours (use the fast-forward control) and compare both eggs!"
    ],
    "observations": {
      "qualitative": [
        {
          "id": "egg_water",
          "label": "De-shelled egg in pure water (after 4 hrs)",
          "options": [
            "Swells up (endosmosis)",
            "Shrinks (exosmosis)",
            "Unchanged"
          ],
          "answer": "Swells up (endosmosis)"
        },
        {
          "id": "egg_salt",
          "label": "De-shelled egg in 25% salt solution (after 4 hrs)",
          "options": [
            "Shrinks (exosmosis)",
            "Swells up (endosmosis)",
            "Unchanged"
          ],
          "answer": "Shrinks (exosmosis)"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Egg in pure water swells because water concentration outside exceeds inside → endosmosis occurs.",
      "Egg in concentrated salt/sugar solution shrinks because water moves out of the egg into the hypertonic solution → exosmosis occurs."
    ],
    "precautions": [
      "Handle and wash de-shelled eggs very carefully so the delicate membrane does not tear.",
      "Use dilute HCl only — concentrated acid will damage the egg membrane."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Note: the book writes 'calcium chloride' in procedure step 1, scientifically egg shells are primarily calcium carbonate (CaCO₃) reacting with dil. HCl to release CO₂ bubbles."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text (i): What happened to the de-shelled egg placed in pure water?",
        "a": "It swelled up because water entered the egg by endosmosis."
      },
      {
        "type": "short",
        "source": "intext",
        "q": "In-text (ii): What happened to the de-shelled egg placed in concentrated salt/sugar solution?",
        "a": "It shrank because water moved out of the egg by exosmosis."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the difference between endosmosis and exosmosis?",
        "a": "Endosmosis is the entry of water into a cell placed in a hypotonic solution (causing swelling). Exosmosis is the exit of water out of a cell placed in a hypertonic solution (causing shrinkage)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What happens if a de-shelled egg is placed in a solution with the same osmotic concentration (isotonic)?",
        "a": "There is no net movement of water, so the egg neither swells nor shrinks (size stays unchanged)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why did the egg swell when placed in water?",
        "a": "Water concentration outside was higher than inside the egg, causing net movement of water inward across the selectively permeable egg membrane."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "Movement of water during osmosis takes place across:",
        "options": [
          "(a) cell wall",
          "(b) cell membrane",
          "(c) cytoplasm",
          "(d) protoplasm"
        ],
        "correct": 1,
        "a": "(b) cell membrane."
      },
      {
        "type": "mcq",
        "source": "end",
        "q": "The plasma membrane which selectively allows solvent and certain solute molecules to pass is:",
        "options": [
          "(a) permeable membrane",
          "(b) selectively permeable membrane",
          "(c) impermeable membrane",
          "(d) semi-permeable membrane"
        ],
        "correct": 1,
        "a": "(b) selectively permeable membrane."
      }
    ],
    "examGuide": {
      "topics": [
        "Osmosis vs diffusion",
        "Hypotonic / Isotonic / Hypertonic",
        "Reverse osmosis & plasmolysis",
        "Turgor pressure & lysis"
      ],
      "extraFormulas": [
        {
          "label": "Osmotic Direction",
          "expr": "Water moves: Hypotonic (high water) → Hypertonic (low water)"
        }
      ],
      "deepNotes": [
        "Diffusion is movement of ANY particles (solid/liquid/gas) down a concentration gradient with NO membrane needed. Osmosis is strictly movement of SOLVENT (water) across a selectively permeable membrane.",
        "If an animal cell (RBC or de-shelled egg) stays in pure water long enough, it can swell and burst (haemolysis/lysis). Plant cells don't burst because the rigid cellulose cell wall pushes back (wall pressure = turgor pressure)!"
      ],
      "traps": [
        "The book text briefly writes 'calcium chloride' of egg shells — scientifically egg shells are calcium carbonate (CaCO₃): CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑!"
      ],
      "viva": [
        {
          "q": "Why do raisins swell in plain water and grapes shrink in thick sugar syrup?",
          "a": "Endosmosis in hypotonic water vs exosmosis in hypertonic sugar syrup."
        }
      ]
    }
  },
  {
    "id": 21,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Plasmolysis in Rhoeo Peel",
    "title": "Plasmolysis in Rhoeo / Tradescantia Leaf Peel",
    "aim": "To study plasmolysis in leaf epidermal peels of Rhoeo or Tradescantia.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "rhoeo_turgid",
          "label": "Rhoeo Peel in Water (Normal / Turgid)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "rhoeo_plasmolysed",
          "label": "Rhoeo Peel in 10% Sugar/Salt (Plasmolysed)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ]
    },
    "theory": [
      "Living cells normally contain plenty of water and are turgid, giving them firm shape.",
      "When placed in a hypertonic salt or sugar solution, water leaves the cell via exosmosis. The protoplast volume shrinks and the cell membrane withdraws from the rigid cell wall, leaving an apparent colourless space — this shrinkage is called plasmolysis."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      },
      {
        "id": "rhoeo",
        "label": "Fresh Rhoeo / Tradescantia leaves",
        "kind": "specimen"
      },
      {
        "id": "sugar_soln",
        "label": "10% sugar (or salt) solution",
        "kind": "chemical"
      },
      {
        "id": "slides",
        "label": "Slide, cover slip & blotting paper",
        "kind": "apparatus"
      },
      {
        "id": "tools",
        "label": "New razor blade, needle, forceps & brush",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Select fresh coloured Rhoeo / Tradescantia leaf",
        "requires": "rhoeo"
      },
      {
        "id": "c2",
        "text": "Keep razor blade, forceps, needle & brush ready",
        "requires": "tools"
      },
      {
        "id": "c3",
        "text": "Prepare 10% sugar/salt solution (10 g in 100 mL water)",
        "requires": "sugar_soln"
      },
      {
        "id": "c4",
        "text": "Set clean slide, cover slip & blotting paper",
        "requires": "slides"
      },
      {
        "id": "c5",
        "text": "Set compound microscope ready at low power",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Cut 3–4 small epidermal peels from the purple lower surface of a Rhoeo or Tradescantia leaf.",
      "Mount one peel in a drop of water, cover with a cover slip, view under low power, and count 25 cells (turgid vs plasmolysed). Capture an image.",
      "Remove the cover slip, add ~5 drops of 10% sugar/salt solution onto the peel, and wait 5 minutes.",
      "Replace the cover slip, blot excess solution, view under low power, count 25 cells again, and capture the plasmolysed view!"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured Rhoeo leaf peel showing normal (turgid) and plasmolysed cells",
      "numeric": [
        {
          "id": "w_turg",
          "label": "In water — Turgid cells (out of 25)",
          "unit": "cells",
          "placeholder": "25",
          "sample": 25
        },
        {
          "id": "w_plas",
          "label": "In water — Plasmolysed cells (out of 25)",
          "unit": "cells",
          "placeholder": "0",
          "sample": 0
        },
        {
          "id": "s_turg",
          "label": "In 10% salt/sugar — Turgid cells",
          "unit": "cells",
          "placeholder": "4",
          "sample": 4
        },
        {
          "id": "s_plas",
          "label": "In 10% salt/sugar — Plasmolysed cells",
          "unit": "cells",
          "placeholder": "21",
          "sample": 21
        }
      ],
      "calculations": [
        {
          "id": "pct_plas",
          "label": "% Plasmolysed in hypertonic solution",
          "unit": "%",
          "formula": "(s_plas / (s_turg + s_plas)) * 100"
        }
      ],
      "qualitative": [
        {
          "id": "pink_change",
          "label": "Change in pink protoplast after 5 min in salt solution",
          "options": [
            "Shrinks away from cell wall",
            "Expands & bursts cell wall",
            "No change"
          ],
          "answer": "Shrinks away from cell wall"
        }
      ]
    },
    "results": [
      "In pure water, nearly all cells remain turgid with pink protoplast filling the cell completely.",
      "In 10% sugar/salt solution ({pct_plas}% plasmolysed), water moves out by exosmosis, causing the pink protoplast to shrink away from the cell wall."
    ],
    "precautions": [
      "Use coloured leaves (Rhoeo, Tradescantia, Coleus) so protoplast shrinkage is clearly visible.",
      "Use a sufficiently concentrated (hypertonic) sugar or salt solution.",
      "Ensure peels remain completely immersed in the solution."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Cell sap is weaker (hypotonic) compared to external 10% salt/sugar solution (hypertonic). The water concentration gradient causes water to move out via exosmosis, shrinking the pink protoplasm."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What moves out from the cells in this experiment? Why?",
        "a": "Water moves out of the cell sap into the external hypertonic solution by exosmosis due to higher water concentration inside the cell."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why do pigments and other cell contents not move out?",
        "a": "Because the living plasma membrane is selectively permeable — it allows small water molecules to pass out while retaining large pigment molecules and cell contents."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why are living cells normally turgid?",
        "a": "Because they normally contain plenty of water inside their vacuoles exerting turgor pressure against the cell wall."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What happens if cells are kept very long in concentrated salt/sugar solution?",
        "a": "Continued exosmosis leads to severe dehydration and irreversible damage, eventually killing the cells."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Between the cell sap and the external salt/sugar solution, which is hypertonic?",
        "a": "The external 10% salt/sugar solution is hypertonic (higher solute concentration, lower water concentration)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Will plasmolysis occur when cells are placed in an isotonic solution?",
        "a": "No. In an isotonic solution, water concentration is equal inside and outside, so there is no net movement of water."
      }
    ],
    "examGuide": {
      "topics": [
        "Anthocyanin pigment in vacuole",
        "Deplasmolysis (reversibility)",
        "Incipient vs complete plasmolysis",
        "Why Rhoeo leaf is chosen"
      ],
      "extraFormulas": [
        {
          "label": "Key Sequence",
          "expr": "Turgid → Exosmosis → Flaccid → Plasmolysed (reversible if placed back in water!)"
        }
      ],
      "deepNotes": [
        "If you quickly move a plasmolysed cell back into pure water, water re-enters by endosmosis and the pink protoplast expands back to the cell wall — this is DEPLASMOLYSIS. (Only if cells aren't dead!)",
        "Rhoeo/Tradescantia lower epidermis contains purple anthocyanin pigment dissolved inside the cell sap, giving natural high-contrast visibility without stain. If boiled first, the membrane denatures and becomes dead/permeable — NO plasmolysis occurs!"
      ],
      "traps": [
        "What fills the colourless gap between cell wall and shrunk plasma membrane in a plasmolysed cell? The EXTERNAL hypertonic sugar/salt solution (NOT air or vacuum!)."
      ],
      "viva": [
        {
          "q": "If Rhoeo peel is boiled before adding salt solution, will plasmolysis occur?",
          "a": "No! Heat destroys the selectively permeable plasma membrane, killing the cell so osmolar control fails."
        }
      ]
    }
  },
  {
    "id": 22,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology / Food Tests",
    "book": "9b",
    "shortTitle": "Starch & Metanil Yellow Test",
    "title": "Test for Starch in Food & Metanil Yellow in Dal",
    "aim": "To test the presence of starch in a given food sample and metanil yellow in pigeon pea (arhar dal).",
    "simType": "food_test",
    "simConfig": {
      "tests": [
        {
          "id": "starch",
          "label": "Part A: Potato Slice + Iodine Solution",
          "resultColor": "#1e1b4b",
          "resultText": "Blue-black colour confirms STARCH is present!"
        },
        {
          "id": "metanil_pure",
          "label": "Part B1: Pure Arhar Dal + Conc. HCl",
          "resultColor": "#facc15",
          "resultText": "No pink colour — unadulterated sample."
        },
        {
          "id": "metanil_adult",
          "label": "Part B2: Adulterated Arhar Dal + Conc. HCl",
          "resultColor": "#ec4899",
          "resultText": "Turns bright PINK — adulterated with Metanil Yellow!"
        }
      ]
    },
    "theory": [
      "Starch is a carbohydrate that gives a characteristic blue (blue-black) colour when brought in contact with iodine solution.",
      "Metanil yellow is an illegal synthetic dye used to adulterate pigeon pea (arhar dal). It turns pink when reacted with concentrated hydrochloric acid (conc. HCl), whereas pure dal shows no pink colour."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "potato",
        "label": "Potato (with skin)",
        "kind": "specimen"
      },
      {
        "id": "dal",
        "label": "Pigeon pea (arhar dal) pieces",
        "kind": "specimen"
      },
      {
        "id": "iodine",
        "label": "Iodine solution",
        "kind": "chemical"
      },
      {
        "id": "hcl",
        "label": "Concentrated HCl",
        "kind": "chemical"
      },
      {
        "id": "tools",
        "label": "Petri dish, test tube, knife & dropper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place thin slice of washed potato in petri dish",
        "requires": "potato"
      },
      {
        "id": "c2",
        "text": "Put dry pigeon pea (arhar dal) pieces in dry test tube",
        "requires": "dal"
      },
      {
        "id": "c3",
        "text": "Keep iodine solution & dropper ready",
        "requires": "iodine"
      },
      {
        "id": "c4",
        "text": "Keep conc. HCl carefully ready for Part B",
        "requires": "hcl"
      }
    ],
    "procedure": [
      "Part A: Wash a potato, place a thin slice in a petri dish, add a few drops of iodine solution, and observe the colour change.",
      "Part B: Place a few dry pieces of pigeon pea (arhar dal) in a dry test tube, add a few drops of conc. HCl, and check whether the mixture turns pink."
    ],
    "observations": {
      "qualitative": [
        {
          "id": "pot_col",
          "label": "Colour of potato slice with iodine",
          "options": [
            "Blue / Blue-black",
            "No change (brown)",
            "Bright pink"
          ],
          "answer": "Blue / Blue-black"
        },
        {
          "id": "dal_col",
          "label": "Colour of adulterated arhar dal with conc. HCl",
          "options": [
            "Pink / Magenta",
            "Blue-black",
            "Remains yellow"
          ],
          "answer": "Pink / Magenta"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Potato slice turns blue-black with iodine → confirms presence of starch.",
      "If pigeon pea turns pink with conc. HCl, it is adulterated with metanil yellow; no colour change indicates unadulterated dal."
    ],
    "precautions": [
      "Handle concentrated HCl very carefully with a dropper."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Starch test can also be performed on rice, wheat flour, etc.",
      "Metanil yellow can also be detected in turmeric powder."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Does the colour of the pigeon pea reaction mixture change? What do you conclude?",
        "a": "If it turns pink, the sample is adulterated with metanil yellow. If there is no pink colour change, the sample is free from metanil yellow."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In what form is food stored in plants?",
        "a": "As starch (a complex carbohydrate)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which is the common adulterant of arhar dal?",
        "a": "Metanil yellow (a harmful synthetic yellow dye; also sometimes Kesari dal)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are the effects of food adulteration?",
        "a": "Food adulteration lowers nutritional value and can cause severe health hazards including stomach disorders, allergies, toxicity, organ damage, and carcinogenic effects (metanil yellow is toxic/carcinogenic)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why does old stock of potato taste sweet?",
        "a": "During prolonged cold storage, enzymes gradually break down stored starch into simpler sugars (like glucose/maltose), making old potatoes taste slightly sweet."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Name some other common adulterants used in foods.",
        "a": "Starch in milk, chalk/washing powder in flour/sugar, brick powder in chilli powder, argemone oil in mustard oil, metanil yellow in turmeric/dal, and papaya seeds in black pepper."
      }
    ],
    "examGuide": {
      "topics": [
        "Amylose-iodine complex (blue-black)",
        "Metanil yellow toxicology & FSSAI tests",
        "Common Indian food adulterants"
      ],
      "extraFormulas": [
        {
          "label": "Quick Adulterant Table",
          "expr": "Starch + I₂ → Blue-black  |  Metanil yellow + HCl → Pink/Magenta"
        }
      ],
      "deepNotes": [
        "Iodine (I₃⁻ ions) slips inside the helical coils of amylose (a starch chain), forming a deep blue-black charge-transfer complex. Heating breaks the helix (colour disappears) and cooling brings it back!",
        "Metanil yellow is a non-permitted azo dye banned under food safety laws — chronic intake harms liver, kidneys, nervous system, and is potentially carcinogenic."
      ],
      "traps": [
        "Cold-stored potatoes turn sweet because amylase breaks insoluble starch down into soluble simple sugars (maltose/glucose)."
      ],
      "viva": [
        {
          "q": "How would you test starch adulteration in milk?",
          "a": "Add a few drops of iodine solution — pure milk stays brownish/yellow, starch-adulterated milk turns blue-black."
        }
      ]
    }
  },
  {
    "id": 23,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Parenchyma & Sclerenchyma",
    "title": "Parenchyma and Sclerenchyma Tissues in Plants",
    "aim": "To study parenchyma and sclerenchyma tissues in plants by preparing temporary slides.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "parenchyma",
          "label": "T.S. Stem — Parenchyma Tissue",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "sclerenchyma",
          "label": "T.S. Stem — Sclerenchyma Tissue",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ]
    },
    "theory": [
      "Plant tissues are broadly classified into meristematic and permanent tissues. Simple permanent tissues include parenchyma, collenchyma, and sclerenchyma; complex permanent tissues are xylem and phloem.",
      "Parenchyma consists of living thin-walled cells with large lumen and storage functions. Sclerenchyma consists of dead, thick-walled lignified cells with reduced lumen providing mechanical support."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "stem",
        "label": "Tender herb stem (balsam/Tridax/Petunia)",
        "kind": "specimen"
      },
      {
        "id": "safranin",
        "label": "Dilute safranin stain & dil. glycerine",
        "kind": "chemical"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope & stem T.S. chart",
        "kind": "apparatus"
      },
      {
        "id": "tools",
        "label": "Razor blade, slide, cover slip, brush, petri dish, blotting paper",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Select tender 3 cm herbaceous stem kept in water",
        "requires": "stem"
      },
      {
        "id": "c2",
        "text": "Keep wet razor blade, brush, slide & cover slip ready",
        "requires": "tools"
      },
      {
        "id": "c3",
        "text": "Keep dilute safranin stain & dilute glycerine ready",
        "requires": "safranin"
      },
      {
        "id": "c4",
        "text": "Set compound microscope & T.S. stem chart",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Hold a 3 cm tender stem vertically and pass a wet razor blade quickly across it to cut ~15 thin, unbroken circular transverse sections into a petri dish of water.",
      "Transfer the thinnest transparent section with a brush into a drop of water on a slide, add 3 drops of dilute safranin for 5 minutes.",
      "Blot excess stain, add 3 drops of dilute glycerine, and gently cover with a cover slip.",
      "Observe under low power, then high power, locate epidermis, cortex (parenchyma), and vascular bundles (sclerenchyma caps), and capture images of both tissues."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured T.S. stem view showing Parenchyma and Sclerenchyma tissues",
      "qualitative": [
        {
          "id": "p_wall",
          "label": "Parenchyma — Cell wall",
          "options": [
            "Thin",
            "Very thick (lignified)"
          ],
          "answer": "Thin"
        },
        {
          "id": "p_ics",
          "label": "Parenchyma — Intercellular spaces",
          "options": [
            "Usually present (loose)",
            "Absent (compact)"
          ],
          "answer": "Usually present (loose)"
        },
        {
          "id": "p_lumen",
          "label": "Parenchyma — Lumen & nucleus",
          "options": [
            "Large lumen, living nucleus present",
            "Obliterated lumen, no nucleus"
          ],
          "answer": "Large lumen, living nucleus present"
        },
        {
          "id": "s_wall",
          "label": "Sclerenchyma — Cell wall & staining",
          "options": [
            "Very thick lignified, deep red with safranin",
            "Thin, mildly stained"
          ],
          "answer": "Very thick lignified, deep red with safranin"
        },
        {
          "id": "s_lumen",
          "label": "Sclerenchyma — Lumen & nucleus",
          "options": [
            "Small/reduced lumen, no nucleus (dead)",
            "Large lumen with nucleus"
          ],
          "answer": "Small/reduced lumen, no nucleus (dead)"
        },
        {
          "id": "s_arr",
          "label": "Sclerenchyma — Arrangement & spaces",
          "options": [
            "Compact, no intercellular spaces",
            "Loose with large spaces"
          ],
          "answer": "Compact, no intercellular spaces"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Parenchyma (living, thin-walled, large lumen, intercellular spaces, mildly stained) forms the bulk of epidermis, cortex, and pith for storage & support.",
      "Sclerenchyma (dead, thick lignified wall, reduced lumen, deep red with safranin, polygonal, compact without spaces) occurs beneath epidermis/above vascular bundles providing strong mechanical support."
    ],
    "precautions": [
      "Use soft, tender herbaceous stems only — avoid hard woody stems.",
      "Take care not to injure your finger while cutting sections.",
      "Always keep plant material and sections in water so they do not dry.",
      "Use dilute safranin stain.",
      "Do not confuse xylem vessels/tracheids with sclerenchyma — xylem stays strictly inside vascular bundles."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Parenchyma: thin walls, circular/oval/polygonal, usually loose with spaces, living with large lumen & visible nucleus under high power.",
      "Sclerenchyma: below epidermis or above vascular bundles, very thick walls staining deep red with safranin, reduced lumen, NO nucleus, compact with no spaces."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "In the transverse section of a stem, which tissue occupies larger space — parenchyma or sclerenchyma?",
        "a": "Parenchyma occupies the much larger space (forming cortex, pith, and packing tissue)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Where are parenchyma and sclerenchyma situated in a stem cross-section?",
        "a": "Parenchyma lies in the epidermis, cortex, and pith. Sclerenchyma lies in patches just below the epidermis (hypodermis) or capping around vascular bundles."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which tissue, when matured, has dead cells?",
        "a": "Sclerenchyma."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Mention the main function of sclerenchyma tissue.",
        "a": "To provide rigid mechanical strength, toughness, and structural support to plant parts."
      },
      {
        "type": "short",
        "source": "end",
        "q": "You can bite soft fruits like guava, grapes, and banana, but not a piece of wood. Why?",
        "a": "Edible pulp of fruits is mostly soft, thin-walled parenchyma cells, whereas wood is made of hard, dead, thick-walled lignified sclerenchyma and xylem fibres."
      }
    ],
    "examGuide": {
      "topics": [
        "Parenchyma, Collenchyma & Sclerenchyma comparison",
        "Chlorenchyma & Aerenchyma",
        "Lignin vs pectin vs cellulose",
        "Sclereids (stone cells) vs fibres"
      ],
      "extraFormulas": [
        {
          "label": "Wall Composition",
          "expr": "Parenchyma: Cellulose  |  Collenchyma: Pectin+Cellulose (corners)  |  Sclerenchyma: Lignin"
        }
      ],
      "deepNotes": [
        "Special parenchyma types: CHLOREchyma (with chloroplasts, photosynthesis in leaves) and AERENchyma (huge air cavities giving buoyancy to aquatic plants like lotus/water hyacinth!).",
        "Collenchyma gives FLEXIBILITY (lets stems bend without breaking). Sclerenchyma (lignified dead cells) gives HARD rigidity (coconut husk, walnut shell, pear grit/stone cells!)."
      ],
      "traps": [
        "Xylem vessels and tracheids ALSO stain deep red with safranin because they are lignified — distinguish them by location (inside vascular bundles) vs sclerenchyma caps!"
      ],
      "viva": [
        {
          "q": "Why does coconut husk float and resist tearing?",
          "a": "Its fibres are dead, thick-walled lignified sclerenchyma cells enclosing hollow air-filled lumens."
        }
      ]
    }
  },
  {
    "id": 24,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Muscle & Nerve Fibres",
    "title": "Striated Muscle Fibre and Nerve Fibre in Animals",
    "aim": "To identify and study striated muscle fibre and nerve fibre in animals.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "striated_muscle",
          "label": "Striated (Skeletal) Muscle Fibre",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "nerve_fibre",
          "label": "Nerve Cell (Neuron — Myelinated & Non-myelinated)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ]
    },
    "theory": [
      "Animal bodies are composed of four basic types of tissues: epithelial, connective, muscular, and neural.",
      "Striated muscle fibres are voluntary, cylindrical, unbranched, multinucleate (syncytium) with alternating dark and light bands.",
      "Nerve cells (neurons) form neural tissue, carrying rapid electrical impulses via dendrites, cell body (cyton), and a long axon (with or without myelin sheath)."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "slides",
        "label": "Permanent slides: Striated muscle & Nerve fibre",
        "kind": "specimen"
      },
      {
        "id": "charts",
        "label": "Animal tissue charts (muscle & neuron)",
        "kind": "specimen"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Set compound microscope upright & adjust mirror",
        "requires": "comp_scope"
      },
      {
        "id": "c2",
        "text": "Place permanent slides of striated muscle & nerve fibre",
        "requires": "slides"
      },
      {
        "id": "c3",
        "text": "Display reference animal tissue charts",
        "requires": "charts"
      }
    ],
    "procedure": [
      "Mount the permanent slide of striated muscle fibre under the compound microscope. Examine under low power, then high power; observe alternating dark & light bands and multiple peripheral nuclei. Capture image.",
      "Compare structures with the tissue chart.",
      "Replace with the permanent slide of nerve fibre. Locate cell body, dendrites, nucleus, axon, myelin sheath (if myelinated), and synaptic terminal. Capture image."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured striated muscle fibre / nerve cell (neuron) view",
      "qualitative": [
        {
          "id": "sm_shape",
          "label": "Striated muscle cell shape",
          "options": [
            "Long, cylindrical, unbranched, non-tapering",
            "Branched spindle-shaped"
          ],
          "answer": "Long, cylindrical, unbranched, non-tapering"
        },
        {
          "id": "sm_bands",
          "label": "Alternate dark & light bands (striations)",
          "options": [
            "Present",
            "Absent"
          ],
          "answer": "Present"
        },
        {
          "id": "sm_nuc",
          "label": "Number of nuclei per fibre",
          "options": [
            "Many nuclei (syncytium)",
            "Always zero"
          ],
          "answer": "Many nuclei (syncytium)"
        },
        {
          "id": "nv_parts",
          "label": "Three main parts of a neuron",
          "options": [
            "Cell body, dendrites, axon",
            "Cell wall, vacuole, chloroplast"
          ],
          "answer": "Cell body, dendrites, axon"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Striated muscle fibres are voluntary, get fatigued when overworked, and show dark/light bands with multiple nuclei (syncytium). (Smooth & cardiac muscles are involuntary.)",
      "Neural tissue (brain, spinal cord, nerves) consists of neurons whose long axon transmits impulses to the next cell."
    ],
    "precautions": [
      "Focus under low power before switching to high power.",
      "Never use coarse adjustment knob under high power objective."
    ],
    "sourcesOfError": [],
    "teacherNotes": [],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Do you see alternate dark and light bands and nuclei along the striated muscle fibre?",
        "a": "Yes — dark bands represent thick filaments and light bands represent thin filaments. Multiple nuclei occur along the fibre (syncytium)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are the features of striated muscle fibre? Where are they found?",
        "a": "Long, cylindrical, non-tapering, unbranched, multinucleated (syncytium) with alternate dark and light bands; voluntary and subject to fatigue. Found in limbs, tongue, face, and body wall attached to bones."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Mention the function of skeletal muscles in our body.",
        "a": "They execute all voluntary movements of body parts and enable locomotion."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are the features observed in a neuron?",
        "a": "A cell body (cyton) containing a nucleus, short branched dendrites that receive impulses, a single long axon (myelinated or non-myelinated) that conducts impulses away, ending in synaptic terminals."
      }
    ],
    "examGuide": {
      "topics": [
        "Striated vs Smooth vs Cardiac muscle table",
        "Myelin sheath & saltatory conduction",
        "Syncytium & sarcomere"
      ],
      "extraFormulas": [
        {
          "label": "Muscle Triad",
          "expr": "Striated: Vol/Multinuc/Unbranched | Smooth: Invol/1-nuc/Spindle | Cardiac: Invol/1-nuc/Branched"
        }
      ],
      "deepNotes": [
        "Striated (skeletal) muscle bands are alternating dark A-bands (myosin thick filaments) and light I-bands (actin thin filaments). Muscle fatigue occurs due to lactic acid buildup during intense anaerobic exercise.",
        "Myelinated neurons transmit electrical impulses MUCH faster than non-myelinated ones because signals jump between gaps called Nodes of Ranvier (saltatory conduction)."
      ],
      "traps": [
        "Cardiac muscle ALSO has striations — don't mix it up! It is involuntary, branched, and has intercalated discs (never fatigues!)."
      ],
      "viva": [
        {
          "q": "Which muscle tissue never fatigues throughout life?",
          "a": "Cardiac muscle tissue of the heart."
        }
      ]
    }
  },
  {
    "id": 25,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Plant Diversity (6 Specimens)",
    "title": "Characteristics of Spirogyra, Agaricus, Moss, Fern, Pinus & Angiosperm",
    "aim": "To study the characteristics of Spirogyra, Agaricus, moss, fern, Pinus and an angiosperm plant.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "spirogyra",
          "label": "Spirogyra (Alga — Thallophyte)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "agaricus",
          "label": "Agaricus (Edible Mushroom — Fungus)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "moss",
          "label": "Moss (Bryophyte)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "fern",
          "label": "Fern (Pteridophyte)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "pinus",
          "label": "Pinus (Gymnosperm)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "angiosperm",
          "label": "Angiosperm (Flowering Plant)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ]
    },
    "theory": [
      "The five major plant groups — Thallophytes, Bryophytes, Pteridophytes, Gymnosperms, and Angiosperms — are classified based on body differentiation and methods of reproduction.",
      "Complexity progresses from simple thallus (Thallophytes) to fully differentiated flowering plants bearing enclosed seeds inside fruits (Angiosperms)."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "spirogyra_slide",
        "label": "Permanent slide of Spirogyra",
        "kind": "specimen"
      },
      {
        "id": "specimens",
        "label": "Specimens: Agaricus, Moss, Fern, Pinus & Angiosperm",
        "kind": "specimen"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Set compound microscope for Spirogyra slide",
        "requires": "comp_scope"
      },
      {
        "id": "c2",
        "text": "Place Spirogyra permanent slide ready",
        "requires": "spirogyra_slide"
      },
      {
        "id": "c3",
        "text": "Arrange Agaricus, Moss, Fern, Pinus & Angiosperm specimens",
        "requires": "specimens"
      }
    ],
    "procedure": [
      "Observe the permanent slide of Spirogyra under low power; notice filamentous cells with spiral ribbon chloroplasts, nucleus, and vacuole. Capture image.",
      "Inspect Agaricus (pileus, gills with spores, stalk, annulus), Moss (3–5 cm central axis, tiny spiral leaves, rhizoids, capsule), Fern (rhizome stem, compound frond leaflets along rachis, adventitious roots), Pinus (woody stem, needle leaves, male & female cones), and Angiosperm (roots, nodes/internodes, leaves, flowers, fruits, seeds)."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured specimen observation from plant diversity study",
      "qualitative": [
        {
          "id": "spir_body",
          "label": "Spirogyra — Body & chloroplasts",
          "options": [
            "Filamentous unbranched thallus, spiral chloroplasts",
            "Woody stem with cones"
          ],
          "answer": "Filamentous unbranched thallus, spiral chloroplasts"
        },
        {
          "id": "agar_f",
          "label": "Agaricus — Fruiting body with spores",
          "options": [
            "Present (pileus with gills, stalk, annulus)",
            "Absent"
          ],
          "answer": "Present (pileus with gills, stalk, annulus)"
        },
        {
          "id": "moss_r",
          "label": "Moss — Attachment structure",
          "options": [
            "Rhizoids (multiseptate)",
            "True tap root"
          ],
          "answer": "Rhizoids (multiseptate)"
        },
        {
          "id": "fern_l",
          "label": "Fern — Leaf type",
          "options": [
            "Large compound leaves (leaflets on rachis)",
            "Needle-like leaves"
          ],
          "answer": "Large compound leaves (leaflets on rachis)"
        },
        {
          "id": "pinus_c",
          "label": "Pinus — Reproductive organs",
          "options": [
            "Male & female cones (naked seeds)",
            "Flowers & fruits"
          ],
          "answer": "Male & female cones (naked seeds)"
        },
        {
          "id": "angio_f",
          "label": "Angiosperm — Flowers, fruits & seeds",
          "options": [
            "All present (enclosed seeds)",
            "Cones only"
          ],
          "answer": "All present (enclosed seeds)"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Table 1 (Spirogyra & Agaricus): Both are thallus bodies without true root/stem/leaves. Spirogyra is microscopic, filamentous & unbranched; Agaricus is macroscopic & fleshy with a spore-bearing fruiting body (pileus, gills, stalk, annulus).",
      "Table 2: Moss has central axis, tiny spiral leaves & rhizoids; Fern has underground rhizome, adventitious roots & compound leaves with sori; Pinus has woody stem, needle leaves & cones; Angiosperm has distinct nodes/internodes, flowers, fruits & enclosed seeds."
    ],
    "precautions": [
      "Handle preserved specimens gently and focus Spirogyra slide carefully under low power."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Spirogyra: filamentous unbranched, cylindrical cells end-to-end, 1–2 spiral ribbon chloroplasts, single large nucleus & vacuole.",
      "Agaricus: macroscopic fleshy fruiting body with stalk, umbrella cap (pileus), annulus ring at base, gills bearing spores beneath cap.",
      "Moss: 3–5 cm erect thallus with central axis, spirally arranged tiny flat green leaves, multiseptate rhizoids.",
      "Fern: differentiated root/stem/leaf; short underground rhizome stem, large compound leaves along rachis, adventitious roots.",
      "Pinus: woody tree with scaly & needle leaves; small tender male cones and large woody mature female cones.",
      "Angiosperm: distinct nodes/internodes, leaves, flowers, fruits, fibrous (monocot) or tap (dicot) roots."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why is Spirogyra green in colour?",
        "a": "Because its cells contain spiral ribbon-shaped chloroplasts rich in chlorophyll pigment (for photosynthesis)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Name two functions common to roots and rhizoids.",
        "a": "(1) Anchorage / fixing the plant body to the substratum. (2) Absorption of water and minerals from the soil/surface."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What do the cones in pine (Pinus) represent?",
        "a": "They represent the reproductive organs — male cones produce pollen grains, and female cones bear exposed (naked) ovules/seeds."
      }
    ],
    "examGuide": {
      "topics": [
        "Plant Kingdom evolution ladder",
        "Cryptogams vs Phanerogams",
        "Gymnosperms vs Angiosperms",
        "Fungi ≠ Plants (Whittaker 5-Kingdom)"
      ],
      "extraFormulas": [
        {
          "label": "Evolution Ladder",
          "expr": "Thallophyta → Bryophyta → Pteridophyta → Gymnosperm → Angiosperm"
        }
      ],
      "deepNotes": [
        "Crucial taxonomy fact: Agaricus (mushroom) belongs to Kingdom FUNGI (heterotrophic saprophyte, chitin cell wall, NO chlorophyll) — though grouped in older lab manuals under thalloid plants!",
        "Bryophytes (mosses) are called 'Amphibians of the Plant Kingdom' because they live on land but need water for fertilisation (swimming sperm). Pteridophytes (ferns) are the FIRST true vascular plants (xylem + phloem). Gymnosperms bear NAKED seeds on cones; Angiosperms bear ENCLOSED seeds inside fruits."
      ],
      "traps": [
        "Cryptogams (hidden/seedless): Thallophyta, Bryophyta, Pteridophyta. Phanerogams (seed-bearing): Gymnosperms & Angiosperms."
      ],
      "viva": [
        {
          "q": "Which plant group first evolved true vascular tissues (xylem and phloem)?",
          "a": "Pteridophytes (ferns)."
        }
      ]
    }
  },
  {
    "id": 26,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Herbarium Sheet Preparation",
    "title": "Prepare a Herbarium Sheet of a Flowering Plant",
    "aim": "To prepare a herbarium sheet of a flowering plant.",
    "simType": "herbarium",
    "simConfig": {
      "sheetDim": "40 × 28 cm"
    },
    "theory": [
      "A herbarium sheet is a thick white card sheet (40 × 28 cm) on which a single dried, pressed plant specimen (with leaves, flowers, and optional fruits) is carefully mounted and labelled for permanent reference.",
      "The term 'Herbarium' refers to the place/laboratory where herbarium sheets are systematically preserved and stored for scientific study."
    ],
    "formulas": [
      {
        "label": "Standard Sheet Size",
        "expr": "40 cm × 28 cm (thick white card sheet)"
      }
    ],
    "materials": [
      {
        "id": "twig",
        "label": "Plant twig (20–25 cm) with leaves & flowers",
        "kind": "specimen"
      },
      {
        "id": "card",
        "label": "Thick white card sheet (40 × 28 cm)",
        "kind": "apparatus"
      },
      {
        "id": "news",
        "label": "Old newspapers / blotting sheets",
        "kind": "apparatus"
      },
      {
        "id": "press",
        "label": "Field press / heavy brick or book",
        "kind": "apparatus"
      },
      {
        "id": "glue_needle",
        "label": "Adhesive, sewing needle & thread",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Collect 20–25 cm flowering twig (non-aquatic, non-thorny)",
        "requires": "twig"
      },
      {
        "id": "c2",
        "text": "Lay out dry newspapers / blotting sheets",
        "requires": "news"
      },
      {
        "id": "c3",
        "text": "Keep heavy brick/book or field press ready",
        "requires": "press"
      },
      {
        "id": "c4",
        "text": "Keep 40 × 28 cm thick white card sheet ready",
        "requires": "card"
      },
      {
        "id": "c5",
        "text": "Keep adhesive, needle & thread ready (NO cellophane tape!)",
        "requires": "glue_needle"
      }
    ],
    "procedure": [
      "Spread the twig neatly inside folded newspaper; flip ONE leaf so its ventral (lower) surface faces upwards.",
      "Cover with newspapers and stack under a heavy weight/field press. Replace dry newspapers daily for 4–5 days until moisture-free.",
      "Apply small spots of adhesive on stem/leaves and mount on the 40 × 28 cm white card sheet.",
      "Stitch the twig gently at a few points using needle and thread, then press flat for 2–3 hours.",
      "Write your name, plant name, place, and date of collection in the bottom-right corner label and capture your herbarium sheet image!"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured completed 40 × 28 cm herbarium sheet with label",
      "qualitative": [
        {
          "id": "ventral",
          "label": "Number of leaves flipped ventrally upward",
          "options": [
            "One leaf (to show underside venation/stomata)",
            "None"
          ],
          "answer": "One leaf (to show underside venation/stomata)"
        },
        {
          "id": "tape",
          "label": "Is cellophane tape allowed?",
          "options": [
            "No — use small adhesive spots + stitching",
            "Yes — cover whole plant"
          ],
          "answer": "No — use small adhesive spots + stitching"
        }
      ],
      "numeric": [
        {
          "id": "days",
          "label": "Drying period in newspaper press",
          "unit": "days",
          "placeholder": "5",
          "sample": 5
        }
      ],
      "calculations": []
    },
    "results": [
      "A properly pressed, dried, stitched, and labelled herbarium sheet (40 × 28 cm) is prepared for long-term botanical reference."
    ],
    "precautions": [
      "Do not select aquatic plants, succulents, or thorny plants.",
      "Choose plants with small leaves and flowers for easier handling.",
      "Spread plant parts gently before pressing.",
      "Ensure ALL moisture is removed before mounting.",
      "Use small quantities of adhesive at a few spots; avoid cellophane tape."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Professional herbaria treat specimens with 1% mercuric chloride or 4% formalin ('poisoning the specimen') to prevent insect/fungal decay; omitted for students because those chemicals are hazardous.",
      "Place fumigants or naphthalene balls inside herbarium storage cupboards.",
      "Encourage students to research 5 important national and international herbaria."
    ],
    "applications": [
      "Long-term botanical reference, taxonomy, biodiversity documentation, and ecological study."
    ],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Why should we NOT prepare herbarium sheets of aquatic plants, succulents, and thorny plants?",
        "a": "Aquatic/succulent plants hold huge amounts of water and rot/shrivel instead of drying cleanly. Thorny plants tear papers, damage neighbouring sheets, and can injure handlers."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are the advantages of a herbarium sheet?",
        "a": "Provides permanent, compact reference records of plants across seasons and regions for identification, taxonomy, research, and education."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why are water plants not suitable for preparing herbarium sheets?",
        "a": "Their soft, water-rich tissues collapse, turn slimy, and easily decay/grow fungus during pressing."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why are plants treated with mercuric chloride or formalin before mounting?",
        "a": "To 'poison' (preserve) the dried specimen against insect attack, fungi, and microbial decomposition."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the difference between a Herbarium and a herbarium sheet?",
        "a": "A herbarium sheet is a single mounted card (40×28 cm) holding one dried specimen. A Herbarium is the institution/laboratory housing a systematic collection of many such sheets."
      }
    ],
    "examGuide": {
      "topics": [
        "Taxonomy & Botanical Nomenclature",
        "Standard herbarium dimensions (40×28 cm / ~41×29 cm)",
        "Famous herbaria (Kew, BSI Kolkata)",
        "Preservation chemicals"
      ],
      "extraFormulas": [
        {
          "label": "Binomial Naming",
          "expr": "Genus species  (e.g. Mangifera indica — italics/underlined)"
        }
      ],
      "deepNotes": [
        "Famous herbaria asked in Olympiads: Royal Botanic Gardens, Kew (UK — world's largest) and Central National Herbarium (BSI, Howrah/Kolkata, India).",
        "Always include locality, habitat, date, collector name, and local/scientific name on the bottom-right label — without metadata a dried specimen loses scientific value!"
      ],
      "traps": [
        "Never use cellophane tape — it yellows, peels, and damages delicate specimens over decades."
      ],
      "viva": [
        {
          "q": "Why is one leaf mounted with its ventral (lower) side facing up?",
          "a": "To allow taxonomists to examine underside hairs, venation, colour, glands, or stomatal density without peeling the specimen off."
        }
      ]
    }
  },
  {
    "id": 27,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Earthworm, Cockroach, Fish, Bird",
    "title": "Features & Adaptations: Earthworm, Cockroach, Bony Fish & Bird",
    "aim": "To study the features and draw diagrams of earthworm, cockroach, bony fish and bird.",
    "simType": "animal_specimens",
    "simConfig": {
      "animals": [
        {
          "id": "earthworm",
          "name": "Earthworm",
          "phylum": "Annelida",
          "habitat": "Moist soil (fossorial)",
          "feature": "Distinct annular segments (metameres); undifferentiated body",
          "adaptation": "Moist slimy skin for respiration; clitellum (segments 14–17)"
        },
        {
          "id": "cockroach",
          "name": "Cockroach",
          "phylum": "Arthropoda (Class: Insecta)",
          "habitat": "Warm, damp dark crevices (nocturnal)",
          "feature": "Segmented body; jointed appendages; 3 pairs of legs",
          "adaptation": "Impervious chitinous cuticle; lateral spiracles for breathing; nocturnal"
        },
        {
          "id": "fish",
          "name": "Bony Fish",
          "phylum": "Chordata (Class: Pisces)",
          "habitat": "Aquatic (water)",
          "feature": "Notochord; 4 pairs of gills covered by operculum; fins",
          "adaptation": "Streamlined body (low water resistance); air bladder for buoyancy"
        },
        {
          "id": "bird",
          "name": "Bird",
          "phylum": "Chordata (Class: Aves)",
          "habitat": "Aerial (sky / trees)",
          "feature": "Notochord; forelimbs modified into wings",
          "adaptation": "Boat-shaped body; feathers (flight & insulation); hollow pneumatic bones"
        }
      ]
    },
    "theory": [
      "Adaptation is an inherent trait — morphological, anatomical, or physiological — enabling living organisms to survive efficiently in their specific habitat.",
      "Studying phylum/class features alongside habitat adaptations connects animal structure directly to function."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "specimens",
        "label": "Preserved earthworm, cockroach, bony fish & stuffed bird",
        "kind": "specimen"
      },
      {
        "id": "charts",
        "label": "Detailed anatomical charts",
        "kind": "specimen"
      },
      {
        "id": "hand_lens",
        "label": "Hand lens",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Arrange all 4 preserved/stuffed animal specimens",
        "requires": "specimens"
      },
      {
        "id": "c2",
        "text": "Set reference anatomical charts on wall/bench",
        "requires": "charts"
      },
      {
        "id": "c3",
        "text": "Keep hand lens ready to inspect segments/spiracles/scales",
        "requires": "hand_lens"
      }
    ],
    "procedure": [
      "Inspect each specimen carefully using the hand lens.",
      "Identify one specific diagnostic feature of its phylum/class and key adaptive features related to its habitat.",
      "Toggle labels on each specimen diagram and capture a reference snapshot."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured labelled specimen view for animal diversity study",
      "qualitative": [
        {
          "id": "ew_p",
          "label": "Earthworm — Phylum & clitellum segments",
          "options": [
            "Annelida (segments 14–17)",
            "Arthropoda (segments 1–3)"
          ],
          "answer": "Annelida (segments 14–17)"
        },
        {
          "id": "ck_p",
          "label": "Cockroach — Phylum/Class & legs",
          "options": [
            "Arthropoda / Insecta — 3 pairs of legs",
            "Chordata — fins"
          ],
          "answer": "Arthropoda / Insecta — 3 pairs of legs"
        },
        {
          "id": "fi_p",
          "label": "Bony fish — Gill cover & buoyancy organ",
          "options": [
            "Operculum & air bladder",
            "Clitellum & spiracles"
          ],
          "answer": "Operculum & air bladder"
        },
        {
          "id": "bi_p",
          "label": "Bird — Forelimbs & bones",
          "options": [
            "Modified into wings; hollow bones",
            "Jointed legs; solid heavy bones"
          ],
          "answer": "Modified into wings; hollow bones"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Each organism displays distinct phylum/class diagnostic characters and habitat-matched adaptations: Earthworm (soil, Annelida), Cockroach (nocturnal crevices, Arthropoda/Insecta), Bony fish (aquatic, Chordata/Pisces), Bird (aerial, Chordata/Aves)."
    ],
    "precautions": [
      "Handle preserved specimens carefully and wash hands after lab work."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Earthworm (Annelida): metameres, moist slimy skin, clitellum formed by fusion of segments 14–17.",
      "Cockroach (Arthropoda, Insecta): segmented, jointed legs (3 pairs), impervious chitinous cuticle, lateral spiracles.",
      "Bony fish (Chordata, Pisces): notochord, 4 pairs of gills under operculum, fins, streamlined body, air bladder.",
      "Bird (Chordata, Aves): notochord, forelimbs modified into wings, boat-shaped body, feathers, hollow air-filled bones."
    ],
    "applications": [
      "Earthworms are known as 'Farmer's Friend' — they burrow, ingest and excrete soil as casts to aerate and loosen soil, and produce nutrient-rich vermicompost."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Name the phyla to which earthworm, cockroach, bony fish, and bird belong.",
        "a": "Earthworm: Annelida. Cockroach: Arthropoda (Class Insecta). Bony fish: Chordata (Class Pisces). Bird: Chordata (Class Aves)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is an adaptation?",
        "a": "A morphological, anatomical, or physiological feature that enables an organism to survive and reproduce successfully in its specific habitat."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In which body segments of an earthworm is the clitellum found?",
        "a": "Segments 14 to 17 (fused together as a prominent glandular band)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How does a cockroach adapt to a wide range of habitats?",
        "a": "Nocturnal habit (avoids predators & desiccation), tough waterproof chitinous cuticle, lateral spiracles for respiration, omnivorous diet, and jointed running legs."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Mention two adaptive characters of a bony fish besides streamlined body and air bladder.",
        "a": "Fins for steering/propulsion/balance, gills protected by an operculum for underwater breathing, and overlapping waterproof mucous-covered scales."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Feathers are an adaptive feature of birds. How are they helpful?",
        "a": "They provide lift and thrust for flight, insulate the body to maintain constant warm temperature, and offer waterproofing and camouflage."
      }
    ],
    "examGuide": {
      "topics": [
        "Invertebrates vs Vertebrates",
        "Cold-blooded vs warm-blooded",
        "Body symmetry & coelom",
        "Flight adaptations in Aves"
      ],
      "extraFormulas": [
        {
          "label": "Heart Chambers",
          "expr": "Fish: 2  |  Amphibian/Reptile: 3 (Croc: 4)  |  Bird/Mammal: 4"
        }
      ],
      "deepNotes": [
        "Earthworm (Annelida) is a true coelomate with closed circulation, skin breathing (cutaneous respiration), and hermaphrodite reproduction (clitellum forms cocoon!).",
        "Cockroach (Arthropoda — largest phylum!) has an OPEN circulatory system (haemolymph), jointed appendages, and tracheal respiration via lateral spiracles.",
        "Bony fish vs Cartilaginous fish (shark): Bony fish have operculum covering gills and an air/swim bladder (don't sink when resting!)."
      ],
      "traps": [
        "Earthworm's skin MUST stay moist to dissolve oxygen for respiration — in dry sunlight it suffocates!"
      ],
      "viva": [
        {
          "q": "Which organism among these has an open circulatory system?",
          "a": "Cockroach (Phylum Arthropoda)."
        }
      ]
    }
  },
  {
    "id": 28,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Monocot vs Dicot Plants",
    "title": "Compare External Features of Monocot & Dicot Plants",
    "aim": "To compare the external features of monocot and dicot plants.",
    "simType": "monocot_dicot",
    "simConfig": {
      "views": [
        "Roots",
        "Leaf Venation",
        "Flower Symmetry",
        "Ovary T.S.",
        "Seed Cotyledons"
      ]
    },
    "theory": [
      "Flowering plants (angiosperms) divide into two major groups: monocots (one cotyledon in seed) and dicots (two cotyledons).",
      "Even without seeds, monocots and dicots can be distinguished reliably by their roots, leaf shape & venation, floral part multiples, and ovary structure."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "dicot",
        "label": "Dicot plant (Hibiscus/rose/Petunia/pea)",
        "kind": "specimen"
      },
      {
        "id": "monocot",
        "label": "Monocot plant (grass/maize/lily)",
        "kind": "specimen"
      },
      {
        "id": "scope",
        "label": "Simple microscope & hand lens",
        "kind": "apparatus"
      },
      {
        "id": "tools",
        "label": "Slide, cover slip & razor blade",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place washed monocot specimen (grass/maize/lily)",
        "requires": "monocot"
      },
      {
        "id": "c2",
        "text": "Place washed dicot specimen (Hibiscus/pea/Petunia)",
        "requires": "dicot"
      },
      {
        "id": "c3",
        "text": "Keep hand lens / dissecting microscope ready",
        "requires": "scope"
      },
      {
        "id": "c4",
        "text": "Keep razor blade & slide ready for ovary T.S.",
        "requires": "tools"
      }
    ],
    "procedure": [
      "Wash and spread the root systems of both plants to identify fibrous vs tap root.",
      "Examine leaf shape and venation (parallel vs reticulate).",
      "Count floral parts (sepals, petals, stamens) — multiples of 3 vs multiples of 4 or 5.",
      "Cut a thin transverse section of each ovary to count carpels (tricarpellary vs bicarpellary/pentacarpellary).",
      "Open seed coats to count cotyledons (1 vs 2) and capture comparison view."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured monocot vs dicot comparative morphology view",
      "qualitative": [
        {
          "id": "roots",
          "label": "Roots (Monocot | Dicot)",
          "options": [
            "Fibrous | Tap root",
            "Tap root | Fibrous"
          ],
          "answer": "Fibrous | Tap root"
        },
        {
          "id": "leaf",
          "label": "Leaf venation (Monocot | Dicot)",
          "options": [
            "Parallel | Reticulate",
            "Reticulate | Parallel"
          ],
          "answer": "Parallel | Reticulate"
        },
        {
          "id": "shape",
          "label": "Leaf shape (Monocot | Dicot)",
          "options": [
            "Narrow elongated | Broad",
            "Broad | Narrow"
          ],
          "answer": "Narrow elongated | Broad"
        },
        {
          "id": "floral",
          "label": "Floral parts multiple (Monocot | Dicot)",
          "options": [
            "Multiple of 3 | Multiple of 4 or 5",
            "Multiple of 5 | Multiple of 3"
          ],
          "answer": "Multiple of 3 | Multiple of 4 or 5"
        },
        {
          "id": "cot",
          "label": "Cotyledons in seed (Monocot | Dicot)",
          "options": [
            "One | Two",
            "Two | One"
          ],
          "answer": "One | Two"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Monocots: fibrous roots, narrow leaves, parallel venation, trimerous flowers (multiple of 3), usually 3 carpels, 1 cotyledon.",
      "Dicots: tap root system, broad leaves, reticulate venation, tetra/pentamerous flowers (multiple of 4/5), 2–5 carpels, 2 cotyledons."
    ],
    "precautions": [
      "Wash roots gently so delicate root branches stay intact.",
      "Handle razor blade carefully when sectioning the ovary."
    ],
    "sourcesOfError": [],
    "teacherNotes": [],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "How do we differentiate between fibrous root system and tap-root system?",
        "a": "Tap root has one thick primary central root growing vertically down with smaller lateral branches (dicots). Fibrous root consists of a cluster of thin, equal-sized roots arising directly from the base of the stem (monocots)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A plant has reticulate venation and 5 sepals, 5 petals, 5 stamens, 5 carpels. Which group is it?",
        "a": "Dicot (dicotyledon), because both reticulate venation and pentamerous flowers (floral parts in multiples of 5) are defining dicot features."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Name two features to quickly classify a plant as monocot or dicot.",
        "a": "Leaf venation (parallel vs reticulate) and root system (fibrous vs tap root) — or number of cotyledons (1 vs 2) and floral part multiples (3 vs 4/5)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Do all flowers have all the floral parts?",
        "a": "No. Complete flowers have all four whorls (sepals, petals, stamens, carpels). Incomplete/unisexual flowers (e.g., maize, cucumber, papaya) lack one or more floral parts."
      }
    ],
    "examGuide": {
      "topics": [
        "Vascular bundle arrangement (ring vs scattered)",
        "Secondary growth (cambium)",
        "Stomata shape (bean vs dumbbell)"
      ],
      "extraFormulas": [
        {
          "label": "5-Second Diagnostic",
          "expr": "Monocot: 1 cot, fibrous, parallel, 3s  |  Dicot: 2 cot, tap, reticulate, 4s/5s"
        }
      ],
      "deepNotes": [
        "Extra anatomical contrast asked in Class 9/10 VVM: Monocot stems have SCATTERED vascular bundles (no cambium → no wood/secondary growth). Dicot stems have vascular bundles arranged in a RING (with cambium → woody trunk growth!).",
        "Monocot guard cells are dumbbell-shaped; dicot guard cells are bean/kidney-shaped!"
      ],
      "traps": [
        "Exceptions exist! Banana & palm look tree-like yet are MONOCOTS; Smilax is a monocot with reticulate-like veins."
      ],
      "viva": [
        {
          "q": "A cross-section of a stem shows vascular bundles scattered randomly. Is it monocot or dicot?",
          "a": "Monocot!"
        }
      ]
    }
  },
  {
    "id": 29,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Life Cycle of Mosquito",
    "title": "Study the Life Cycle of a Mosquito",
    "aim": "To study the life cycle of a mosquito.",
    "simType": "lifecycle",
    "simConfig": {
      "organism": "mosquito",
      "stages": [
        {
          "id": "egg",
          "title": "1. Eggs",
          "habitat": "Stagnant water surface",
          "desc": "Deposited on stagnant water bodies (ponds, ditches, coolers, tyres). Hatch within a few hours to days."
        },
        {
          "id": "larva",
          "title": "2. Larva (Wriggler)",
          "habitat": "Aquatic surface",
          "desc": "Feeds on decaying plant matter; breathes through a specialised siphon tube. Sheds skin (moults) several times over days to weeks."
        },
        {
          "id": "pupa",
          "title": "3. Pupa (Tumbler)",
          "habitat": "Aquatic",
          "desc": "Non-feeding resting/metamorphosing stage just prior to adulthood; lasts a few days."
        },
        {
          "id": "adult",
          "title": "4. Adult Mosquito",
          "habitat": "Aerial",
          "desc": "Emerges from pupa; cuticle hardens before flying. Males feed on plant nectar; females need protein-rich blood meal to lay eggs (also drink nectar). Lives several weeks."
        }
      ]
    },
    "theory": [
      "The mosquito undergoes complete metamorphosis through four morphologically distinct stages.",
      "Its habitat shifts dramatically: egg, larva, and pupa are aquatic (in stagnant water), whereas the adult is aerial."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "chart",
        "label": "Mosquito life cycle chart / museum specimen",
        "kind": "specimen"
      },
      {
        "id": "slides",
        "label": "Permanent slides of stages",
        "kind": "specimen"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Display mosquito life cycle chart",
        "requires": "chart"
      },
      {
        "id": "c2",
        "text": "Arrange permanent slides of egg, larva, pupa & adult",
        "requires": "slides"
      },
      {
        "id": "c3",
        "text": "Prepare compound microscope for slide review",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Click through all four stages in the interactive life-cycle diagram.",
      "Observe aquatic vs aerial habitat, feeding habits, breathing siphon, and moulting.",
      "Capture a diagram snapshot for your observation sheet."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured mosquito life cycle stages diagram",
      "qualitative": [
        {
          "id": "order",
          "label": "Correct sequence of life cycle stages",
          "options": [
            "Egg → Larva → Pupa → Adult",
            "Egg → Pupa → Larva → Adult"
          ],
          "answer": "Egg → Larva → Pupa → Adult"
        },
        {
          "id": "moult",
          "label": "Stage where moulting occurs",
          "options": [
            "Larva",
            "Pupa",
            "Adult"
          ],
          "answer": "Larva"
        },
        {
          "id": "nonfeed",
          "label": "Stage that does NOT feed",
          "options": [
            "Pupa",
            "Larva",
            "Adult female"
          ],
          "answer": "Pupa"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "The mosquito completes its life cycle in 4 stages: Egg (aquatic) → Larva (aquatic, feeds & moults, breathes via siphon) → Pupa (aquatic, non-feeding metamorphosis) → Adult (aerial)."
    ],
    "precautions": [],
    "sourcesOfError": [],
    "teacherNotes": [
      "Four distinct stages: (i) Egg deposited in water; (ii) Larva lives at surface, moults several times; (iii) Pupa does not feed; (iv) Adult emerges, hardens body parts, flies.",
      "Permanent slides of each stage may be focused under a compound microscope."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why is it important to study the life cycle of a mosquito?",
        "a": "To identify vulnerable aquatic breeding stages so we can break the cycle and prevent deadly vector-borne diseases like malaria, dengue, and chikungunya."
      },
      {
        "type": "short",
        "source": "end",
        "q": "At which stage does moulting take place?",
        "a": "During the larval stage (several layers of skin are shed as the larva grows)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why does only the female mosquito require a blood meal?",
        "a": "Blood provides rich proteins needed by the female to develop and mature a fresh batch of eggs. Males feed only on flower nectar."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What conditions help mosquitoes breed?",
        "a": "Stagnant water bodies (ponds, ditches, open coolers, pots, discarded tyres) combined with warm, humid weather."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Suggest three measures to check mosquito breeding.",
        "a": "(1) Eliminate stagnant water / empty coolers & containers weekly. (2) Spray thin layer of kerosene/oil on stagnant water to suffocate larvae's breathing siphons. (3) Introduce larvivorous fish (e.g., Gambusia) or use safe biological/chemical larvicides."
      }
    ],
    "examGuide": {
      "topics": [
        "Complete metamorphosis (Holometabolous)",
        "Anopheles vs Aedes vs Culex comparison",
        "Breeding control strategies"
      ],
      "extraFormulas": [
        {
          "label": "Disease Vectors",
          "expr": "Anopheles → Malaria  |  Aedes → Dengue/Chikungunya/Zika  |  Culex → Filariasis"
        }
      ],
      "deepNotes": [
        "High-yield exam comparison: Anopheles rests at a 45° angle to walls, lays eggs singly with air floats on clean water; Culex rests parallel, lays egg rafts on dirty/polluted water; Aedes (tiger mosquito, black-and-white stripes) bites in DAYTIME and breeds in clean stagnant water (coolers, flower pots)!"
      ],
      "traps": [
        "Spraying kerosene/oil on ponds kills larvae NOT by poisoning, but by breaking surface tension and blocking their breathing siphon tubes!"
      ],
      "viva": [
        {
          "q": "Which biological agent feeds actively on mosquito larvae in ponds?",
          "a": "Gambusia fish (larvivorous fish)."
        }
      ]
    }
  },
  {
    "id": 30,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Life Cycle of Malarial Parasite",
    "title": "Study the Life Cycle of Malarial Parasite (Plasmodium)",
    "aim": "To study the life cycle of malarial parasite.",
    "simType": "lifecycle",
    "simConfig": {
      "organism": "plasmodium",
      "stages": [
        {
          "id": "A",
          "title": "A. Infected Bite (Human)",
          "habitat": "Human bloodstream",
          "desc": "Infected female Anopheles injects slender infective sporozoites into human blood."
        },
        {
          "id": "B",
          "title": "B. Liver Phase",
          "habitat": "Human liver cells (hepatocytes)",
          "desc": "Within 30 minutes, sporozoites enter liver cells and multiply into thousands of parasites within a week."
        },
        {
          "id": "C",
          "title": "C. RBC Infection",
          "habitat": "Human red blood cells",
          "desc": "Parasitic cells (merozoites) re-enter blood and invade red blood cells."
        },
        {
          "id": "D",
          "title": "D. RBC Rupture & Fever",
          "habitat": "Human blood",
          "desc": "Multiplication ruptures RBCs, releasing parasites + toxins → triggers malaria chills & high fever."
        },
        {
          "id": "E",
          "title": "E. Gametocytes Form",
          "habitat": "Human blood",
          "desc": "Some parasites differentiate into male and female gametocytes (sex cells)."
        },
        {
          "id": "F",
          "title": "F. Transmission to Vector",
          "habitat": "Female Anopheles bite",
          "desc": "Another mosquito bites the infected human and ingests gametocytes along with blood."
        },
        {
          "id": "G",
          "title": "G. Fertilization & Oocyst",
          "habitat": "Mosquito midgut (stomach)",
          "desc": "Gametocytes fertilize → zygote → oocyst wall forms. Thousands of sporozoites multiply inside."
        },
        {
          "id": "H",
          "title": "H. Salivary Glands",
          "habitat": "Mosquito salivary glands",
          "desc": "Oocyst ruptures; sporozoites migrate to salivary glands ready to infect the next human host."
        }
      ]
    },
    "theory": [
      "Plasmodium (the malarial parasite) completes a complex life cycle involving two hosts: humans (asexual cycle) and the female Anopheles mosquito vector (sexual cycle).",
      "Four species cause human malaria: P. vivax, P. falciparum (most deadly), P. malariae, and P. ovale.",
      "Symptoms include chills, fever, sweats, headache, nausea, body aches, and anaemia. Confirmed via blood smear microscopy or Rapid Diagnostic Test (RDT); traditional treatment drugs contain quinine."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "chart",
        "label": "Chart of Plasmodium life cycle",
        "kind": "specimen"
      },
      {
        "id": "slides",
        "label": "Permanent slides of malarial blood smear",
        "kind": "specimen"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Display Plasmodium life-cycle chart (stages A–H)",
        "requires": "chart"
      },
      {
        "id": "c2",
        "text": "Place malarial parasite blood smear slide ready",
        "requires": "slides"
      },
      {
        "id": "c3",
        "text": "Prepare compound microscope",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Step through Stages A to H across both Human Host (asexual) and Mosquito Vector (sexual).",
      "Identify exact stage causing chills/fever (RBC rupture) and exact stage transmitted between hosts.",
      "Capture a diagram snapshot for your observation record."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured Plasmodium (malarial parasite) life cycle A–H flowchart",
      "qualitative": [
        {
          "id": "vector",
          "label": "Vector transmitting malaria",
          "options": [
            "Female Anopheles mosquito",
            "Male Anopheles mosquito",
            "Housefly"
          ],
          "answer": "Female Anopheles mosquito"
        },
        {
          "id": "deadly",
          "label": "Most deadly Plasmodium species",
          "options": [
            "Plasmodium falciparum",
            "Plasmodium vivax",
            "Plasmodium ovale"
          ],
          "answer": "Plasmodium falciparum"
        },
        {
          "id": "hosts",
          "label": "Asexual host | Sexual host",
          "options": [
            "Human | Mosquito",
            "Mosquito | Human"
          ],
          "answer": "Human | Mosquito"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Plasmodium alternates between Human (asexual: sporozoites → liver → RBC rupture → gametocytes) and Female Anopheles Mosquito (sexual: gametocytes → zygote → oocyst → sporozoites in salivary glands)."
    ],
    "precautions": [],
    "sourcesOfError": [],
    "teacherNotes": [
      "About 435 Anopheles species exist; ~30–40 act as malaria vectors.",
      "P. falciparum complications include jaundice, swollen liver, rapid breathing, fluid in lungs, cerebral abnormalities, coagulation defects, and cardiac issues.",
      "Note: in Step F the textbook printed 'sporozoites' by slip, scientifically the mosquito ingests gametocytes (which fertilize inside the mosquito midgut as stated in Step G!).",
      "Show permanent blood smear slides of malaria-infected RBCs if available."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What are the different species of malarial parasite that cause malaria?",
        "a": "Plasmodium vivax, Plasmodium falciparum (deadliest), Plasmodium malariae, and Plasmodium ovale."
      },
      {
        "type": "short",
        "source": "end",
        "q": "When do the symptoms of malaria such as fever and chills appear?",
        "a": "When infected red blood cells (RBCs) rupture, releasing a fresh wave of parasites along with their toxins into the bloodstream."
      },
      {
        "type": "short",
        "source": "end",
        "q": "When a mosquito bites an infected person, which stage does it ingest?",
        "a": "Gametocytes (male and female sex cells) circulating in the blood — note the book's Teacher Note briefly says 'sporozoites', though biologically gametocytes are the infective stage to mosquitoes."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How does the malarial parasite reproduce in red blood cells?",
        "a": "Asexually by multiple fission (schizogony), producing many daughter parasitic cells (merozoites) inside each RBC."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why are people suffering from malaria anaemic?",
        "a": "Because Plasmodium invades and repeatedly ruptures large numbers of red blood cells (RBCs), drastically lowering haemoglobin and RBC count."
      }
    ],
    "examGuide": {
      "topics": [
        "Asexual (schizogony) vs sexual (sporogony)",
        "Quinine & Cinchona bark",
        "Sickle-cell malaria resistance",
        "Ronald Ross discovery"
      ],
      "extraFormulas": [
        {
          "label": "Cycle Locations",
          "expr": "Human: Liver → RBC (Chills)  |  Mosquito: Midgut → Salivary Glands"
        }
      ],
      "deepNotes": [
        "Sir Ronald Ross discovered in 1897 (Secunderabad, India) that female Anopheles transmits malaria — winning the 1902 Nobel Prize!",
        "Haemozoin is the toxic yellow-brown pigment released when infected RBCs rupture, triggering periodic fever spikes (every 48 hrs in P. vivax, 72 hrs in P. malariae).",
        "Traditional anti-malarial drug Quinine is extracted from the bark of the Cinchona tree (modern drugs include chloroquine & artemisinin)."
      ],
      "traps": [
        "IMPORTANT textbook erratum: When a mosquito bites an infected human, it ingests GAMETOCYTES (not sporozoites!). Humans receive SPOROZOITES from the mosquito."
      ],
      "viva": [
        {
          "q": "Which Plasmodium species causes cerebral malaria and is the most fatal?",
          "a": "Plasmodium falciparum."
        }
      ]
    }
  },
  {
    "id": 31,
    "unit": 2,
    "unitName": "The World of Living",
    "subject": "Biology",
    "book": "9b",
    "shortTitle": "Crop Plant Diseases",
    "title": "Symptoms of Diseases in Locally Available Crop Plants",
    "aim": "To collect and study symptoms of diseases in locally available crop plants.",
    "simType": "microscope",
    "simConfig": {
      "mode": "compound",
      "specimens": [
        {
          "id": "leaf_rust",
          "label": "Rust-Infected Crop Leaf (Spores & Hyphae)",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        },
        {
          "id": "plant_blight",
          "label": "Bacterial Blight / Dry Spot Tissue",
          "eyepiece": "10X",
          "objectives": [
            "10X",
            "40X"
          ]
        }
      ]
    },
    "theory": [
      "Microbes like fungi, bacteria, and viruses act as parasites causing serious crop diseases (bacterial blights, smuts, white rust, black rust, tobacco mosaic).",
      "The infected plant is the host and the microbe is the parasite. Note that poor growth can sometimes be mineral deficiency rather than disease."
    ],
    "formulas": [],
    "materials": [
      {
        "id": "plants",
        "label": "2–3 diseased crop/ornamental plants",
        "kind": "specimen"
      },
      {
        "id": "slides",
        "label": "Permanent slides + blank slides & cover slips",
        "kind": "apparatus"
      },
      {
        "id": "tools",
        "label": "Hand lens, needle & brush",
        "kind": "apparatus"
      },
      {
        "id": "comp_scope",
        "label": "Compound microscope",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place diseased plant specimens on bench",
        "requires": "plants"
      },
      {
        "id": "c2",
        "text": "Keep hand lens, needle, brush & blank slides ready",
        "requires": "tools"
      },
      {
        "id": "c3",
        "text": "Set compound microscope ready to inspect spores/hyphae",
        "requires": "comp_scope"
      }
    ],
    "procedure": [
      "Examine each diseased plant externally for discolouration, spots, patches, softness, or decay; note whether localized or whole-plant.",
      "Scrape a tiny bit of the infected spot onto a drop of water on a slide, cover with cover slip.",
      "Inspect under low power microscope for fungal spores and filamentous branched colourless hyphae, and capture an image."
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured microscopic view of fungal spores and hyphae from infected plant",
      "qualitative": [
        {
          "id": "p1_part",
          "label": "Plant 1 (Rust) — Infected part",
          "options": [
            "Leaf",
            "Root only",
            "Flower only"
          ],
          "answer": "Leaf"
        },
        {
          "id": "p1_ext",
          "label": "Extent of infection",
          "options": [
            "Localised spots",
            "No visible spots"
          ],
          "answer": "Localised spots"
        },
        {
          "id": "p1_sp",
          "label": "Spores visible under microscope?",
          "options": [
            "Yes",
            "No"
          ],
          "answer": "Yes"
        },
        {
          "id": "p1_hy",
          "label": "Hyphae visible under microscope?",
          "options": [
            "Yes (branched colourless filaments)",
            "No"
          ],
          "answer": "Yes (branched colourless filaments)"
        }
      ],
      "numeric": [],
      "calculations": []
    },
    "results": [
      "Infected leaves show discoloured dry/soft patches, fungal spores, and branched colourless filamentous hyphae damaging host plant cells."
    ],
    "precautions": [
      "Wash hands thoroughly after handling diseased plant material.",
      "Remember that stunted growth is not always microbial — check for mineral deficiency too."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Can be conducted as a group activity; assign plant collection in advance.",
      "Hyphae appear as filamentous, colourless, branched delicate strands.",
      "Ask students to research 5 crop diseases causing major economic loss in India."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Are spores and hyphae visible under the microscope in the scraped rust slide?",
        "a": "Yes — microscopic examination of fungal infections reveals tiny round/oval spores and delicate, branched, colourless filamentous hyphae."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are parasites? How do they obtain food?",
        "a": "Organisms that live on or inside another living organism (the host), absorbing nutrients directly from it and often harming or killing the host."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How do parasitic microbes spread from plant to plant?",
        "a": "Through wind/air-borne spores, rain/irrigation water, infected soil, contaminated seeds, farming tools, and insect vectors."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How do farmers check the spread of diseases in their fields?",
        "a": "Using disease-resistant crop varieties, seed treatment, crop rotation, destroying infected plants, proper field drainage, and timely fungicides/bactericides/pesticides."
      }
    ],
    "examGuide": {
      "topics": [
        "Plant pathogens (fungi, bacteria, viruses)",
        "Bordeaux mixture & crop control",
        "Deficiency vs infectious disease"
      ],
      "extraFormulas": [
        {
          "label": "Classic Diseases",
          "expr": "Wheat Rust (Fungus) · Citrus Canker (Bacteria) · Tobacco Mosaic (Virus)"
        }
      ],
      "deepNotes": [
        "Not every yellow leaf is infected! Nitrogen deficiency turns older leaves uniformly pale yellow (chlorosis); iron deficiency yellows young leaves; magnesium causes interveinal yellowing.",
        "Fungal rusts/smuts produce millions of airborne spores; viral diseases (TMV, papaya leaf curl) have NO hyphae/spores and typically spread via insect vectors like whiteflies or aphids."
      ],
      "traps": [
        "Bacterial & viral plant diseases cannot be cured with fungicides!"
      ],
      "viva": [
        {
          "q": "Name the first virus ever discovered (by Ivanovsky / Beijerinck) in a crop plant.",
          "a": "Tobacco Mosaic Virus (TMV)."
        }
      ]
    }
  },
  {
    "id": 32,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Distance–Time (s–t) Graph",
    "title": "Distance–Time Graph for Uniform Speed",
    "aim": "To plot distance–time (s–t) graph for an object moving with a uniform speed from a given set of s and t data and to determine the speed of the object.",
    "simType": "graph_st",
    "simConfig": {
      "xLabel": "Time, t (s)",
      "yLabel": "Distance, s (m)",
      "xMax": 12,
      "yMax": 120,
      "xScaleNote": "1 s = 1 cm",
      "yScaleNote": "10 m = 2 cm",
      "points": [
        [
          0,
          0
        ],
        [
          1,
          10
        ],
        [
          2,
          20
        ],
        [
          3,
          30
        ],
        [
          4,
          40
        ],
        [
          5,
          50
        ],
        [
          6,
          60
        ],
        [
          7,
          70
        ],
        [
          8,
          80
        ],
        [
          9,
          90
        ],
        [
          10,
          100
        ]
      ],
      "slopePairs": [
        [
          2,
          6
        ],
        [
          3,
          8
        ]
      ]
    },
    "theory": [
      "An object moving equal distances in equal intervals of time has uniform speed; if speed or direction changes, its motion is non-uniform.",
      "For uniform motion, distance travelled is directly proportional to time taken (s ∝ t), so the s–t graph is a straight line.",
      "Picking two points A(t₁, s₁) and B(t₂, s₂) forms right triangle ABC where AC = (t₂ − t₁) and BC = (s₂ − s₁). The slope equals speed v.",
      "Graphs allow both interpolation (reading values inside the data range) and extrapolation (predicting values beyond the data range)."
    ],
    "formulas": [
      {
        "label": "Speed (Uniform)",
        "expr": "v = s / t"
      },
      {
        "label": "Slope of s–t Graph",
        "expr": "v = BC / AC = (s₂ − s₁) / (t₂ − t₁)"
      }
    ],
    "materials": [
      {
        "id": "graph_paper",
        "label": "Graph paper (15 cm × 25 cm grid)",
        "kind": "apparatus"
      },
      {
        "id": "pencil_ruler",
        "label": "Sharp pencil & ruler",
        "kind": "apparatus"
      },
      {
        "id": "data_table",
        "label": "Specimen s–t data table (0–10 s, 0–100 m)",
        "kind": "specimen"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place graph paper & draw perpendicular axes OX and OY",
        "requires": "graph_paper"
      },
      {
        "id": "c2",
        "text": "Use sharp pencil & ruler to mark scales (x: 1 s = 1 cm; y: 10 m = 2 cm)",
        "requires": "pencil_ruler"
      },
      {
        "id": "c3",
        "text": "Load Table 1 distance–time data (0–10 s)",
        "requires": "data_table"
      }
    ],
    "procedure": [
      "Inspect the ranges: t ranges 0–10 s; s ranges 0–100 m.",
      "Draw OX (time) and OY (distance) slightly inside the bottom-left corner to utilize maximum graph paper.",
      "Click each (t, s) data point on the interactive graph paper to plot it, then join all points into a straight line.",
      "Select two integral points A(t₁, s₁) and B(t₂, s₂) to construct slope triangle ABC and read speed v = (s₂ − s₁)/(t₂ − t₁). Capture the graph image!"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured plotted Distance–Time (s–t) graph with slope triangle",
      "numeric": [
        {
          "id": "t1",
          "label": "Point A — Time t₁",
          "unit": "s",
          "placeholder": "2",
          "sample": 2
        },
        {
          "id": "s1",
          "label": "Point A — Distance s₁",
          "unit": "m",
          "placeholder": "20",
          "sample": 20
        },
        {
          "id": "t2",
          "label": "Point B — Time t₂",
          "unit": "s",
          "placeholder": "6",
          "sample": 6
        },
        {
          "id": "s2",
          "label": "Point B — Distance s₂",
          "unit": "m",
          "placeholder": "60",
          "sample": 60
        },
        {
          "id": "t3",
          "label": "Trial 2 Point A — Time t₁",
          "unit": "s",
          "placeholder": "3",
          "sample": 3
        },
        {
          "id": "s3",
          "label": "Trial 2 Point A — Distance s₁",
          "unit": "m",
          "placeholder": "30",
          "sample": 30
        },
        {
          "id": "t4",
          "label": "Trial 2 Point B — Time t₂",
          "unit": "s",
          "placeholder": "8",
          "sample": 8
        },
        {
          "id": "s4",
          "label": "Trial 2 Point B — Distance s₂",
          "unit": "m",
          "placeholder": "80",
          "sample": 80
        }
      ],
      "calculations": [
        {
          "id": "v1",
          "label": "Speed (Trial 1: Δs/Δt)",
          "unit": "m/s",
          "formula": "(s2 - s1) / (t2 - t1)"
        },
        {
          "id": "v2",
          "label": "Speed (Trial 2: Δs/Δt)",
          "unit": "m/s",
          "formula": "(s4 - s3) / (t4 - t3)"
        },
        {
          "id": "v_avg",
          "label": "Average Speed of the Car",
          "unit": "m/s",
          "formula": "(((s2 - s1)/(t2 - t1)) + ((s4 - s3)/(t4 - t3))) / 2"
        }
      ],
      "qualitative": [
        {
          "id": "shape",
          "label": "Shape of plotted s–t graph",
          "options": [
            "Straight line inclined to time axis",
            "Curved parabola",
            "Horizontal line"
          ],
          "answer": "Straight line inclined to time axis"
        }
      ]
    },
    "results": [
      "The distance–time graph is a straight line, proving the car moves with uniform speed.",
      "Average speed of the car = {v_avg} m/s."
    ],
    "precautions": [
      "Plot graphs using a sharp-tipped pencil.",
      "Choose scales so that the maximum area of the graph paper is utilised for accurate interpretation."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Provide students with different distance–time data sets for extra practice.",
      "Take origin O slightly away from the left bottom corner.",
      "Clearly label physical quantities, units on axes, and scale at top-right corner."
    ],
    "applications": [
      "Comparing speeds of different objects directly from slopes — steeper slope means greater speed.",
      "Extrapolating the graph predicts position at times beyond the recorded interval."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What is the shape of the s–t graph for uniform speed? Which quantity does its slope represent?",
        "a": "A straight line inclined to the time axis. Its slope represents speed (velocity magnitude)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What will be the s–t graph for an object at rest?",
        "a": "A straight horizontal line parallel to the time (x) axis (constant distance)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If an s–t graph is parallel to the time axis, what do you conclude?",
        "a": "The object is at rest (zero speed; its position does not change with time)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Can you imagine a motion with an s–t graph parallel to the distance axis?",
        "a": "No — that would mean covering infinite distance in zero time (infinite speed), which is physically impossible."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Justify utilising the maximum part of the graph paper.",
        "a": "Larger spacing between divisions makes plotting and reading intermediate values much more accurate and minimizes percentage reading error."
      },
      {
        "type": "short",
        "source": "end",
        "q": "State considerations when choosing scales for a graph.",
        "a": "Examine range (max − min), available grid divisions, aim to use maximum area, and pick clean easy-to-read round multiples (1, 2, 5, 10)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What type of speed–time graph do you expect for an object with varying speed?",
        "a": "A curved line (or inclined straight line if acceleration is uniform) — NOT a horizontal line."
      }
    ],
    "examGuide": {
      "topics": [
        "Uniform vs non-uniform motion",
        "Slope = tan θ interpretation",
        "Distance vs displacement",
        "Interpolation vs extrapolation"
      ],
      "extraFormulas": [
        {
          "label": "Slope & Angle",
          "expr": "Speed v = Δs/Δt = tan θ  (θ = angle with time axis)"
        },
        {
          "label": "Average Speed (equal distances)",
          "expr": "v_avg = 2v₁v₂ / (v₁ + v₂)  [Harmonic mean!]"
        }
      ],
      "deepNotes": [
        "If Car A makes angle 30° and Car B makes angle 60° with the time axis, ratio of their speeds is tan 30° : tan 60° = (1/√3) : √3 = 1 : 3 (NOT 30:60 = 1:2!).",
        "A distance–time graph can NEVER slope downward (distance travelled only increases or stays flat), whereas a displacement–time (x–t) graph CAN slope downward when an object reverses direction!"
      ],
      "traps": [
        "Equal distances at speeds v₁ & v₂: average speed is 2v₁v₂/(v₁+v₂), NOT (v₁+v₂)/2!"
      ],
      "viva": [
        {
          "q": "Two lines on an s–t graph make 30° and 60° with the t-axis. Find the ratio of their speeds.",
          "a": "v₁/v₂ = tan 30° / tan 60° = 1/3 (1 : 3)."
        }
      ]
    }
  },
  {
    "id": 33,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Velocity–Time (v–t) Graph",
    "title": "Velocity–Time Graph for Uniform Acceleration",
    "aim": "To plot the velocity–time (v–t) graph for an object moving with uniform acceleration and to determine its acceleration and the distance moved.",
    "simType": "graph_vt",
    "simConfig": {
      "xLabel": "Time, t (s)",
      "yLabel": "Velocity, v (m/s)",
      "xMax": 55,
      "yMax": 110,
      "xScaleNote": "5 s = 1 cm",
      "yScaleNote": "10 m/s = 2 cm",
      "points": [
        [
          0,
          0
        ],
        [
          5,
          10
        ],
        [
          10,
          20
        ],
        [
          15,
          30
        ],
        [
          20,
          40
        ],
        [
          25,
          50
        ],
        [
          30,
          60
        ],
        [
          35,
          70
        ],
        [
          40,
          80
        ],
        [
          45,
          90
        ],
        [
          50,
          100
        ]
      ]
    },
    "theory": [
      "Acceleration is the rate of change of velocity per unit time. If velocity changes by equal amounts in equal intervals of time, acceleration is uniform and the v–t graph is a straight line.",
      "The slope of the v–t graph gives acceleration (a). The total area under the v–t graph (rectangle ABCD + triangle ADE) gives the distance s travelled."
    ],
    "formulas": [
      {
        "label": "Acceleration (Slope)",
        "expr": "a = ED / DA = (v₂ − v₁) / (t₂ − t₁)"
      },
      {
        "label": "Distance (Area under v–t)",
        "expr": "s = v₁(t₂ − t₁) + ½(v₂ − v₁)(t₂ − t₁)"
      }
    ],
    "materials": [
      {
        "id": "graph_paper",
        "label": "Graph paper (15 cm × 25 cm)",
        "kind": "apparatus"
      },
      {
        "id": "pencil_ruler",
        "label": "Sharp pencil & ruler",
        "kind": "apparatus"
      },
      {
        "id": "data_table",
        "label": "Specimen v–t data (0–50 s, 0–100 m/s)",
        "kind": "specimen"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place graph paper & draw axes OX (t) and OY (v)",
        "requires": "graph_paper"
      },
      {
        "id": "c2",
        "text": "Mark scales with sharp pencil (5 s = 1 cm; 10 m/s = 2 cm)",
        "requires": "pencil_ruler"
      },
      {
        "id": "c3",
        "text": "Load Table 1 v–t data (0–50 s)",
        "requires": "data_table"
      }
    ],
    "procedure": [
      "Plot all (t, v) data points (0–50 s, 0–100 m/s) on the graph paper and draw the straight line.",
      "Pick two integral points to read slope triangle AED and compute acceleration a = (v₂ − v₁)/(t₂ − t₁).",
      "Shade the area under the line from t = 0 to 50 s (and 10 s sub-intervals) to compute distance by Eq. (3) and by counting squares. Capture graph!"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured plotted Velocity–Time (v–t) graph with slope & shaded area",
      "numeric": [
        {
          "id": "t1",
          "label": "Point A — Time t₁",
          "unit": "s",
          "placeholder": "10",
          "sample": 10
        },
        {
          "id": "v1",
          "label": "Point A — Velocity v₁",
          "unit": "m/s",
          "placeholder": "20",
          "sample": 20
        },
        {
          "id": "t2",
          "label": "Point E — Time t₂",
          "unit": "s",
          "placeholder": "40",
          "sample": 40
        },
        {
          "id": "v2",
          "label": "Point E — Velocity v₂",
          "unit": "m/s",
          "placeholder": "80",
          "sample": 80
        },
        {
          "id": "s_sq",
          "label": "Total distance (by counting squares, 0–50 s)",
          "unit": "m",
          "placeholder": "2500",
          "sample": 2500
        }
      ],
      "calculations": [
        {
          "id": "accel",
          "label": "Acceleration a = (v₂ − v₁)/(t₂ − t₁)",
          "unit": "m/s²",
          "formula": "(v2 - v1)/(t2 - t1)"
        },
        {
          "id": "dist_interval",
          "label": "Distance in [t₁, t₂] via Eq. (3)",
          "unit": "m",
          "formula": "v1*(t2-t1) + 0.5*(v2-v1)*(t2-t1)"
        },
        {
          "id": "dist_total",
          "label": "Total distance (0–50 s, triangle ½×50×100)",
          "unit": "m",
          "formula": "0.5 * 50 * 100"
        }
      ],
      "qualitative": [
        {
          "id": "nature",
          "label": "Shape of v–t graph for uniform acceleration",
          "options": [
            "Straight line sloping upwards",
            "Horizontal line",
            "Vertical line"
          ],
          "answer": "Straight line sloping upwards"
        }
      ]
    },
    "results": [
      "The velocity–time graph is a straight line sloping with the time axis, confirming uniform acceleration.",
      "Acceleration = {accel} m/s². Total distance (0–50 s) by Eq. (3) = {dist_total} m; by counting squares = {s_sq} m."
    ],
    "precautions": [
      "Plot graphs using a sharp-tipped pencil.",
      "Utilise maximum area of the graph paper for better precision."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Complete Experiment 32 (s–t graph) first.",
      "Take origin O slightly away from the bottom-left corner, label units and top-right scale."
    ],
    "applications": [
      "Comparing accelerations via slopes; larger area under v–t graph directly indicates greater distance travelled."
    ],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "What is the nature and slope of the v–t graph for uniform velocity?",
        "a": "A straight horizontal line parallel to the time axis; its slope (acceleration) is zero."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the v–t graph shape for (a) uniform acceleration, (b) non-uniform acceleration?",
        "a": "(a) Inclined straight line. (b) Curved (or zig-zag) line."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the shape of the v–t graph for an object at rest?",
        "a": "A straight line coinciding with the time axis (v = 0 for all t)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What do you conclude if a v–t graph is parallel to the time axis?",
        "a": "The object moves with constant (uniform) velocity and zero acceleration."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Can you imagine a v–t graph parallel to the velocity axis?",
        "a": "No — that implies infinite acceleration (velocity jumping instantaneously in zero time)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Two cars start from rest with different uniform accelerations for 15 min. Which travels more distance?",
        "a": "The car with the steeper v–t slope (greater acceleration) covers a larger area under its graph, hence travels more distance."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why utilise maximum part of graph paper?",
        "a": "To maximise scale resolution, making readings and slope/area calculations more accurate."
      },
      {
        "type": "short",
        "source": "end",
        "q": "State considerations while choosing graph scales.",
        "a": "Data range, available grid length, maximum paper usage, and simple readable unit increments."
      }
    ],
    "examGuide": {
      "topics": [
        "3 Equations of Motion derived graphically",
        "Deceleration / negative slope",
        "Distance vs displacement from v–t area"
      ],
      "extraFormulas": [
        {
          "label": "Kinematic Equations",
          "expr": "v = u + at  |  s = ut + ½at²  |  v² − u² = 2as"
        },
        {
          "label": "Area Rule",
          "expr": "Total Distance = Σ |Area|  |  Displacement = Σ (+/− Area)"
        }
      ],
      "deepNotes": [
        "A straight line sloping DOWNWARD from v = u to v = 0 represents uniform retardation (negative acceleration, e.g., braking car or ball thrown straight up).",
        "If a v–t curve dips below the time axis (negative velocity), add magnitudes for DISTANCE, subtract below-axis area for DISPLACEMENT."
      ],
      "traps": [
        "Can an object have zero velocity and non-zero acceleration? YES — at the highest point of a vertically thrown ball (v = 0, a = 9.8 m/s² downward!)."
      ],
      "viva": [
        {
          "q": "A car accelerates uniformly from 0 to 20 m/s in 10 s. Find distance without equations.",
          "a": "Area of v–t triangle = ½ × base × height = ½ × 10 × 20 = 100 m."
        }
      ]
    }
  },
  {
    "id": 34,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Newton's Third Law",
    "title": "Third Law of Motion Using Two Spring Balances",
    "aim": "To study the third law of motion using two spring balances.",
    "simType": "third_law",
    "simConfig": {
      "panMassG": 50,
      "g": 9.8,
      "masses": [
        0,
        50,
        100,
        150,
        200,
        250
      ]
    },
    "theory": [
      "Newton's third law states: to every action there is an equal and opposite reaction. Action and reaction forces are equal in magnitude, opposite in direction, and always act on two different objects.",
      "Connecting two identical spring balances A and B with B anchored to a rigid support, pulling A via a hanging pan over a frictionless pulley shows FA = FB at every load."
    ],
    "formulas": [
      {
        "label": "Third Law",
        "expr": "F(A on B) = −F(B on A)   →   |FA| = |FB|"
      },
      {
        "label": "Total Weight",
        "expr": "W = (M + m) × g   (in kg × 9.8 m/s²)"
      }
    ],
    "materials": [
      {
        "id": "bal_ab",
        "label": "Two identical spring balances (0–5 N / 0–500 g)",
        "kind": "apparatus"
      },
      {
        "id": "pulley",
        "label": "Frictionless pulley at table edge",
        "kind": "apparatus"
      },
      {
        "id": "pan",
        "label": "Pan of known mass (50 g) & weight box",
        "kind": "apparatus"
      },
      {
        "id": "thread",
        "label": "Inextensible thread",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Verify zero mark on both identical spring balances A & B",
        "requires": "bal_ab"
      },
      {
        "id": "c2",
        "text": "Attach fixed end of balance B to rigid wall support",
        "requires": "bal_ab"
      },
      {
        "id": "c3",
        "text": "Clamp frictionless pulley at edge of table",
        "requires": "pulley"
      },
      {
        "id": "c4",
        "text": "Tie inextensible thread connecting A over pulley to pan",
        "requires": "thread"
      },
      {
        "id": "c5",
        "text": "Keep pan (50 g) hanging freely & weight box ready",
        "requires": "pan"
      }
    ],
    "procedure": [
      "Record range, least count, g = 9.8 m/s², and pan mass m = 50 g (0.05 kg → 0.49 N).",
      "Ensure thread does not touch the table top and pan hangs freely.",
      "Record both spring balance readings FA and FB with empty pan (M = 0 g).",
      "Add masses (50, 100, 150, 200, 250 g) onto the pan and observe FA and FB match at every step!"
    ],
    "observations": {
      "numeric": [
        {
          "id": "m_pan",
          "label": "Mass of pan (m)",
          "unit": "g",
          "placeholder": "50",
          "sample": 50
        },
        {
          "id": "g",
          "label": "Local g",
          "unit": "m/s²",
          "placeholder": "9.8",
          "sample": 9.8
        },
        {
          "id": "fa1",
          "label": "Trial (M=100 g) — Reading FA",
          "unit": "N",
          "placeholder": "1.47",
          "sample": 1.47
        },
        {
          "id": "fb1",
          "label": "Trial (M=100 g) — Reading FB",
          "unit": "N",
          "placeholder": "1.47",
          "sample": 1.47
        },
        {
          "id": "fa2",
          "label": "Trial (M=200 g) — Reading FA",
          "unit": "N",
          "placeholder": "2.45",
          "sample": 2.45
        },
        {
          "id": "fb2",
          "label": "Trial (M=200 g) — Reading FB",
          "unit": "N",
          "placeholder": "2.45",
          "sample": 2.45
        }
      ],
      "calculations": [
        {
          "id": "diff1",
          "label": "|FA − FB| (M=100 g)",
          "unit": "N",
          "formula": "Math.abs(fa1 - fb1)"
        },
        {
          "id": "diff2",
          "label": "|FA − FB| (M=200 g)",
          "unit": "N",
          "formula": "Math.abs(fa2 - fb2)"
        }
      ],
      "qualitative": [
        {
          "id": "act_react",
          "label": "Do action and reaction act on the same object?",
          "options": [
            "No — on two different objects",
            "Yes — same object"
          ],
          "answer": "No — on two different objects"
        }
      ]
    },
    "results": [
      "Both spring balances show identical readings (|FA − FB| = {diff1} N and {diff2} N), confirming that action and reaction forces are equal in magnitude, opposite in direction, and act on different bodies."
    ],
    "precautions": [
      "Ensure both spring balance pointers rest at zero mark before use.",
      "Note readings only when pointers come completely to rest.",
      "Choose spring balances with uniform, evenly spaced calibrations.",
      "Use inextensible thread so stretching does not alter force."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Train students on spring balance readings first (Experiments 3 & 4).",
      "Because both balances are identical, g-calibration errors cancel during force comparison.",
      "If balances read only grams, multiply readings by local g to obtain force in Newtons."
    ],
    "applications": [
      "Walking on road (foot pushes ground backward → ground pushes foot forward), swimming, rocket propulsion, and gun recoil."
    ],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: How do we move on the road? Identify action-reaction forces — do they produce equal accelerations?",
        "a": "Action: foot pushes the ground backward. Reaction: ground pushes foot forward (friction). No — equal forces produce vastly different accelerations because Earth's mass is enormous compared to a human (a = F/m)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why do we find it difficult to move on sand?",
        "a": "Loose sand yields backward when pushed by our foot, so it cannot exert an adequate forward reaction force."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a cart pulls back equally on a horse, why does the horse-cart system move?",
        "a": "Action and reaction act on different objects. The horse pushes backward against the ground; the ground pushes the horse forward with a force exceeding the cart's backward friction, producing net forward acceleration."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A spring balance is calibrated in mass. Does it measure mass or weight?",
        "a": "It actually measures weight (gravitational force pulling the spring), though its scale is marked in equivalent mass units assuming a standard g."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A Kolkata-calibrated spring balance reads 60 g at New Delhi. What is its accurate mass, and what would it read on the Moon?",
        "a": "Accurate mass ≈ 60 g (g is nearly identical in Kolkata & Delhi). On the Moon (g ≈ 1/6 Earth's), it would read only about 10 g!"
      },
      {
        "type": "short",
        "source": "end",
        "q": "A spring balance reads 495 g for a 500 g mass. Explain — does it violate Newton's third law?",
        "a": "No. Differences come from calibration error, friction inside the balance, zero error, or local g variation — never a violation of the third law."
      }
    ],
    "examGuide": {
      "topics": [
        "Why action & reaction never cancel",
        "Recoil velocity (momentum conservation)",
        "Apparent weight in elevator"
      ],
      "extraFormulas": [
        {
          "label": "Momentum Conservation",
          "expr": "m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂"
        },
        {
          "label": "Gun Recoil",
          "expr": "V_gun = −(m_bullet × v_bullet) / M_gun"
        }
      ],
      "deepNotes": [
        "Action and reaction are ALWAYS equal in magnitude, opposite in direction, simultaneous, of the same nature, and act on TWO DIFFERENT objects — that is why they NEVER cancel each other out!",
        "If you connect two identical spring balances in SERIES (one after another) hanging a 10 N weight: BOTH balances read 10 N (NOT 5 N each!). Only in parallel sharing does each read 5 N."
      ],
      "traps": [
        "A book sitting on a table has Weight (gravity) and Normal force — they are EQUAL & OPPOSITE, yet they are NOT an action-reaction pair because both act on the SAME book!"
      ],
      "viva": [
        {
          "q": "Two identical spring balances hang in series supporting a 2 kg block. What does each read?",
          "a": "Each reads 2 kg (19.6 N), because tension is transmitted equally through the series chain!"
        }
      ]
    }
  },
  {
    "id": 35,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Limiting Friction",
    "title": "Variation of Limiting Friction with Mass & Surface",
    "aim": "To study the variation in limiting friction with mass and the nature of surfaces in contact.",
    "simType": "friction",
    "simConfig": {
      "blockMass": 200,
      "panMass": 20,
      "g": 9.8,
      "surfaces": [
        {
          "id": "glass",
          "label": "Glass Top (smooth)",
          "mu": 0.2,
          "color": "#dbeafe"
        },
        {
          "id": "mica",
          "label": "Wood Mica Top (rougher)",
          "mu": 0.38,
          "color": "#e5c39c"
        }
      ]
    },
    "theory": [
      "Friction opposes relative motion between surfaces in contact, rising to match applied force up to a maximum value called limiting friction.",
      "Once the pulling force through the string slightly exceeds limiting friction, an unbalanced force acts and the block begins to slide."
    ],
    "formulas": [
      {
        "label": "Limiting Friction",
        "expr": "F(lim) = (m + p) × g   [in Newtons]"
      }
    ],
    "materials": [
      {
        "id": "block",
        "label": "Wooden block with hook",
        "kind": "apparatus"
      },
      {
        "id": "surfaces",
        "label": "Glass top & wood-mica top planes",
        "kind": "apparatus"
      },
      {
        "id": "pulley",
        "label": "Frictionless pulley + spirit level",
        "kind": "apparatus"
      },
      {
        "id": "pan",
        "label": "Pan (20 g) + weight box + forceps",
        "kind": "apparatus"
      },
      {
        "id": "spring_bal",
        "label": "Spring balance + string + 100 g masses",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Level glass/mica plane horizontally using spirit level",
        "requires": "surfaces"
      },
      {
        "id": "c2",
        "text": "Fix smooth pulley at edge aligned with block hook",
        "requires": "pulley"
      },
      {
        "id": "c3",
        "text": "Weigh wooden block (M) with spring balance & place on surface",
        "requires": "block"
      },
      {
        "id": "c4",
        "text": "Tie horizontal string to block & hanging pan (m)",
        "requires": "pan"
      },
      {
        "id": "c5",
        "text": "Keep forceps & 100 g masses ready",
        "requires": "spring_bal"
      }
    ],
    "procedure": [
      "Level the Glass Top plane using the spirit level and note block mass M = 200 g and pan mass m = 20 g.",
      "Place masses q = 0, 200, 400 g on the wooden block. Gradually add small weights p to the pan using forceps, tapping gently, until the block just begins to slide!",
      "Switch surface to Wood Mica Top and repeat for the same q values. Compare limiting friction on both surfaces."
    ],
    "observations": {
      "numeric": [
        {
          "id": "g_p0",
          "label": "Glass (q=0 g): Pan mass p to slide",
          "unit": "g",
          "placeholder": "20",
          "sample": 20
        },
        {
          "id": "g_p1",
          "label": "Glass (q=200 g): Pan mass p to slide",
          "unit": "g",
          "placeholder": "60",
          "sample": 60
        },
        {
          "id": "m_p0",
          "label": "Wood Mica (q=0 g): Pan mass p to slide",
          "unit": "g",
          "placeholder": "56",
          "sample": 56
        },
        {
          "id": "m_p1",
          "label": "Wood Mica (q=200 g): Pan mass p to slide",
          "unit": "g",
          "placeholder": "132",
          "sample": 132
        }
      ],
      "calculations": [
        {
          "id": "fg0",
          "label": "Limiting friction Glass (q=0)",
          "unit": "N",
          "formula": "((20 + g_p0)/1000)*9.8"
        },
        {
          "id": "fg1",
          "label": "Limiting friction Glass (q=200)",
          "unit": "N",
          "formula": "((20 + g_p1)/1000)*9.8"
        },
        {
          "id": "fm0",
          "label": "Limiting friction Wood Mica (q=0)",
          "unit": "N",
          "formula": "((20 + m_p0)/1000)*9.8"
        },
        {
          "id": "fm1",
          "label": "Limiting friction Wood Mica (q=200)",
          "unit": "N",
          "formula": "((20 + m_p1)/1000)*9.8"
        }
      ],
      "qualitative": [
        {
          "id": "more_f",
          "label": "Which surface produced greater friction?",
          "options": [
            "Wood Mica & wooden block",
            "Glass & wooden block"
          ],
          "answer": "Wood Mica & wooden block"
        }
      ]
    },
    "results": [
      "Limiting friction increases directly with the weight of the block (Glass: {fg0} N → {fg1} N).",
      "Limiting friction depends on the nature of surfaces — friction between Wood Mica and wood ({fm0} N) is greater than between Glass and wood ({fg0} N)."
    ],
    "precautions": [
      "Use as smooth/frictionless a pulley as possible.",
      "Keep the string inextensible and strictly horizontal between block and pulley.",
      "Ensure both contact surfaces are clean and dry.",
      "Keep the hanging pan horizontal.",
      "Tap the plane very gently after each weight addition.",
      "Handle weights with forceps so they do not slip."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Choose block and pan mass judiciously — if the empty pan exceeds limiting friction, observations with block alone are impossible.",
      "Alternative improvised setup (Fig. 35.2): pull the block horizontally directly with a spring balance and record the peak force just before sliding."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why is use of a frictionless pulley advised?",
        "a": "To avoid adding extra axle friction to the measured pan weight, ensuring string tension equals the true limiting friction."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What if the empty pan weighs more than the limiting friction?",
        "a": "The block will immediately start sliding before any mass is added, making it impossible to measure limiting friction for the unloaded block."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In which direction does friction act on the block?",
        "a": "Opposite to the direction of applied force (horizontal, away from the pulley)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is the thread kept horizontal?",
        "a": "So that 100% of tension acts horizontally to oppose friction, without creating a vertical component that alters the normal reaction force."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How does grease or oil affect limiting friction?",
        "a": "It forms a thin lubricating film separating surface irregularities, drastically decreasing limiting friction."
      },
      {
        "type": "short",
        "source": "end",
        "q": "A 100 g block slides at tension x N. What tension is needed if (a) an identical block is stacked on top, (b) placed side-by-side connected?",
        "a": "In both cases, total normal weight doubles (200 g), so limiting friction doubles to 2x N (limiting friction depends on normal force, not contact area)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How can limiting friction be used to measure a force?",
        "a": "By pulling horizontally with a spring balance and noting the maximum reading right before the block breaks free."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is a sound heard as the block slides?",
        "a": "Microscopic surface irregularities catch, vibrate, and release rapidly as surfaces rub, converting some kinetic energy into sound waves."
      }
    ],
    "examGuide": {
      "topics": [
        "Static vs Limiting vs Kinetic friction",
        "Coefficient of friction (μ)",
        "Angle of repose / friction",
        "Contact area independence"
      ],
      "extraFormulas": [
        {
          "label": "Limiting Friction Law",
          "expr": "f_lim = μ_s × N  (N = mg on flat plane)"
        },
        {
          "label": "Friction Ordering",
          "expr": "f_static(max) > f_kinetic > f_rolling"
        }
      ],
      "deepNotes": [
        "Static friction is SELF-ADJUSTING — it equals whatever horizontal push you apply up to μ_s N! Once sliding starts, kinetic friction (μ_k N) is slightly LOWER than limiting friction.",
        "Does limiting friction depend on the apparent surface area of the block (laying flat vs standing on its edge)? NO! It depends only on Normal Force (N) and nature of the two surfaces!"
      ],
      "traps": [
        "If you stack block B on block A vs tie A and B side-by-side: total weight N is identical → total limiting friction is identical!"
      ],
      "viva": [
        {
          "q": "A 5 kg block rests on a table with μ_s = 0.4. You push with 12 N. What is the friction force?",
          "a": "f_lim = 0.4 × 5 × 9.8 = 19.6 N. Since push (12 N) < f_lim, the block does NOT move, and static friction = 12 N (NOT 19.6 N!)."
        }
      ]
    }
  },
  {
    "id": 36,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Archimedes' Principle",
    "title": "Verify Archimedes' Principle",
    "aim": "To verify Archimedes' principle.",
    "simType": "archimedes",
    "simConfig": {
      "mode": "partial_full",
      "liquids": [
        {
          "id": "tap",
          "label": "Tap Water",
          "density": 1.0,
          "color": "#60a5fa"
        }
      ],
      "solids": [
        {
          "id": "stone",
          "label": "Metal Block / Stone",
          "massG": 200,
          "volMl": 40
        }
      ]
    },
    "theory": [
      "Archimedes' principle (law of buoyancy) states: any object wholly or partly immersed in a fluid experiences an upward buoyant force equal in magnitude to the weight of the fluid it displaces.",
      "The volume of displaced fluid equals the volume of the submerged portion of the solid."
    ],
    "formulas": [
      {
        "label": "Apparent Loss in Weight",
        "expr": "W = W₀ − W₁"
      },
      {
        "label": "Weight of Displaced Water",
        "expr": "Ww = V × ρ × g   (ρ = 1000 kg/m³)"
      }
    ],
    "materials": [
      {
        "id": "overflow",
        "label": "Overflow-can + wooden block",
        "kind": "apparatus"
      },
      {
        "id": "meas_cyl",
        "label": "Measuring cylinder (100 mL, LC 1 mL)",
        "kind": "apparatus"
      },
      {
        "id": "spring_bal",
        "label": "Spring balance + laboratory stand",
        "kind": "apparatus"
      },
      {
        "id": "solid",
        "label": "Non-porous solid block / stone + silk thread",
        "kind": "specimen"
      },
      {
        "id": "water",
        "label": "Tap water",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Place overflow-can on wooden block & fill to spout brim",
        "requires": "overflow"
      },
      {
        "id": "c2",
        "text": "Place dry measuring cylinder under overflow-can spout",
        "requires": "meas_cyl"
      },
      {
        "id": "c3",
        "text": "Clamp spring balance vertically on lab stand (zero checked)",
        "requires": "spring_bal"
      },
      {
        "id": "c4",
        "text": "Tie non-porous solid with silk thread & weigh in air (W₀)",
        "requires": "solid"
      }
    ],
    "procedure": [
      "Note range, least count, and weight of solid in air W₀.",
      "Lower the solid in steps: ~25% immersed, ~50% immersed, ~75% immersed, and 100% immersed.",
      "At each step wait for dripping to stop, record submerged weight W₁ and displaced water volume V in the cylinder.",
      "Compare apparent loss (W₀ − W₁) with weight of displaced water (Ww = V × ρ × g)."
    ],
    "observations": {
      "numeric": [
        {
          "id": "w0",
          "label": "Weight of solid in air (W₀)",
          "unit": "N",
          "placeholder": "1.96",
          "sample": 1.96
        },
        {
          "id": "w_half",
          "label": "Half immersed — Spring reading W₁",
          "unit": "N",
          "placeholder": "1.76",
          "sample": 1.76
        },
        {
          "id": "v_half",
          "label": "Half immersed — Displaced water V",
          "unit": "mL",
          "placeholder": "20",
          "sample": 20
        },
        {
          "id": "w_full",
          "label": "Fully immersed — Spring reading W₁",
          "unit": "N",
          "placeholder": "1.57",
          "sample": 1.57
        },
        {
          "id": "v_full",
          "label": "Fully immersed — Displaced water V",
          "unit": "mL",
          "placeholder": "40",
          "sample": 40
        }
      ],
      "calculations": [
        {
          "id": "loss_h",
          "label": "Apparent loss (half)",
          "unit": "N",
          "formula": "w0 - w_half"
        },
        {
          "id": "ww_h",
          "label": "Weight displaced water (half)",
          "unit": "N",
          "formula": "(v_half / 1000) * 9.8"
        },
        {
          "id": "loss_f",
          "label": "Apparent loss (full)",
          "unit": "N",
          "formula": "w0 - w_full"
        },
        {
          "id": "ww_f",
          "label": "Weight displaced water (full)",
          "unit": "N",
          "formula": "(v_full / 1000) * 9.8"
        }
      ],
      "qualitative": []
    },
    "results": [
      "Apparent loss in weight (full = {loss_f} N) equals weight of displaced water ({ww_f} N). Same holds for partial immersion ({loss_h} N ≈ {ww_h} N). Archimedes' principle is verified!"
    ],
    "precautions": [
      "Graduations on cylinder & spring balance should be evenly spaced.",
      "Solid must be non-porous and denser than water so it sinks without absorbing water.",
      "Read lower meniscus at eye level with no air bubbles.",
      "Take spring balance readings only when pointer rests; account for any zero error.",
      "Use silk thread rather than cotton (cotton absorbs water)."
    ],
    "sourcesOfError": [
      "Water impurities alter density; cotton thread absorbs water; uneven graduations."
    ],
    "teacherNotes": [
      "Experiments 36 and 37 share similar objectives; students may perform either one.",
      "A large beaker with a spout can replace an overflow-can if unavailable."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why does the pointer of a spring balance move up when the stone is immersed in water?",
        "a": "Water exerts an upward buoyant force (upthrust) on the stone, reducing its apparent weight and allowing the spring to contract slightly."
      },
      {
        "type": "short",
        "source": "end",
        "q": "State factors on which buoyant force depends.",
        "a": "(1) Volume of the immersed portion of the body, (2) Density of the fluid, and (3) Acceleration due to gravity (g)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What happens to apparent weight loss in salty water vs tap water?",
        "a": "Apparent loss increases in salty water because salty water has greater density, increasing the weight of displaced fluid (buoyant force)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "State two precautions when using an overflow-can.",
        "a": "(1) Fill strictly up to the brim until excess dripping completely stops. (2) Keep it on a flat horizontal support and avoid splashing while lowering the solid."
      },
      {
        "type": "short",
        "source": "end",
        "q": "As an object is gradually lowered into water, how does apparent loss change?",
        "a": "It increases steadily as more volume submerges, then becomes constant once the object is completely immersed."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is a fluid? How does it differ from liquids, gases, and solids?",
        "a": "Any substance that can flow — both liquids and gases are fluids. Solids have rigid fixed shape and do not flow."
      }
    ],
    "examGuide": {
      "topics": [
        "Laws of flotation",
        "Fraction of volume submerged",
        "Centre of buoyancy",
        "Ship/submarine/iceberg physics"
      ],
      "extraFormulas": [
        {
          "label": "Buoyant Force",
          "expr": "F_B = V_sub × ρ_fluid × g"
        },
        {
          "label": "Floating Fraction",
          "expr": "V_sub / V_total = ρ_object / ρ_fluid"
        }
      ],
      "deepNotes": [
        "Iceberg rule (classic VVM question!): ρ_ice ≈ 0.92 g/cm³, ρ_sea ≈ 1.03 g/cm³ → fraction submerged ≈ 0.92/1.03 ≈ 89% underwater, only ~11% visible above!",
        "Melting floating ice cube in water: water level REMAINS UNCHANGED (the melted water exactly fills the volume previously displaced!)."
      ],
      "traps": [
        "Buoyant force depends on fluid density and SUBMERGED VOLUME — NOT on the mass or material of the submerged solid!"
      ],
      "viva": [
        {
          "q": "An aluminium block and a lead block of identical volume are fully submerged in water. Which feels greater upthrust?",
          "a": "EXACTLY EQUAL upthrust, because both displace the same volume of water!"
        }
      ]
    }
  },
  {
    "id": 37,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Weight Loss: Tap vs Salty Water",
    "title": "Loss in Weight in Tap Water vs Strongly Salty Water",
    "aim": "To establish the relation between the loss in weight of a solid when fully immersed in (i) tap water and (ii) strongly salty water, with the weight of water displaced, taking two different solids.",
    "simType": "archimedes",
    "simConfig": {
      "mode": "two_liquids",
      "liquids": [
        {
          "id": "tap",
          "label": "Tap Water (ρ = 1.0 g/mL)",
          "density": 1.0,
          "color": "#60a5fa"
        },
        {
          "id": "salty",
          "label": "Strongly Salty Water (ρ = 1.2 g/mL)",
          "density": 1.2,
          "color": "#38bdf8"
        }
      ],
      "solids": [
        {
          "id": "brass",
          "label": "Solid 1: Brass Block (252 g, 30 mL)",
          "massG": 252,
          "volMl": 30
        },
        {
          "id": "iron",
          "label": "Solid 2: Iron Block (312 g, 40 mL)",
          "massG": 312,
          "volMl": 40
        }
      ]
    },
    "theory": [
      "When a solid is fully immersed in a liquid, its apparent loss in weight equals the weight of liquid displaced.",
      "Denser liquids (like strongly salty water) displace a greater weight for the same solid volume, producing a larger upward buoyant force."
    ],
    "formulas": [
      {
        "label": "Buoyant Force (Displaced Liquid)",
        "expr": "Ww = V × ρ(liquid) × g"
      }
    ],
    "materials": [
      {
        "id": "overflow",
        "label": "Overflow-can + wooden block",
        "kind": "apparatus"
      },
      {
        "id": "meas_cyl",
        "label": "Measuring cylinder (100 mL, LC 1 mL)",
        "kind": "apparatus"
      },
      {
        "id": "spring_bal",
        "label": "Spring balance + laboratory stand",
        "kind": "apparatus"
      },
      {
        "id": "solids",
        "label": "Two non-porous solids + silk thread",
        "kind": "specimen"
      },
      {
        "id": "liquids",
        "label": "Tap water & strongly salty water",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Verify spring balance zero mark & stand clamp",
        "requires": "spring_bal"
      },
      {
        "id": "c2",
        "text": "Fill overflow-can to brim on wooden block",
        "requires": "overflow"
      },
      {
        "id": "c3",
        "text": "Place measuring cylinder under spout",
        "requires": "meas_cyl"
      },
      {
        "id": "c4",
        "text": "Prepare both non-porous solids (brass & iron)",
        "requires": "solids"
      },
      {
        "id": "c5",
        "text": "Keep tap water & strongly salty water ready",
        "requires": "liquids"
      }
    ],
    "procedure": [
      "Weigh Solid 1 (brass) and Solid 2 (iron) in air.",
      "Immerse Solid 1 fully in tap water, measure apparent weight and displaced volume V. Repeat for Solid 2.",
      "Refill overflow-can with strongly salty water (ρ = 1.2 g/mL) and repeat for both solids.",
      "Compare weight loss in tap water vs strongly salty water."
    ],
    "observations": {
      "numeric": [
        {
          "id": "s1_air",
          "label": "Solid 1 in air (W₀)",
          "unit": "N",
          "placeholder": "2.47",
          "sample": 2.47
        },
        {
          "id": "s1_tap",
          "label": "Solid 1 in tap water",
          "unit": "N",
          "placeholder": "2.18",
          "sample": 2.18
        },
        {
          "id": "s1_salt",
          "label": "Solid 1 in salty water",
          "unit": "N",
          "placeholder": "2.12",
          "sample": 2.12
        },
        {
          "id": "s1_v",
          "label": "Solid 1 volume displaced (V)",
          "unit": "mL",
          "placeholder": "30",
          "sample": 30
        },
        {
          "id": "s2_air",
          "label": "Solid 2 in air (W₀)",
          "unit": "N",
          "placeholder": "3.06",
          "sample": 3.06
        },
        {
          "id": "s2_tap",
          "label": "Solid 2 in tap water",
          "unit": "N",
          "placeholder": "2.67",
          "sample": 2.67
        },
        {
          "id": "s2_salt",
          "label": "Solid 2 in salty water",
          "unit": "N",
          "placeholder": "2.59",
          "sample": 2.59
        },
        {
          "id": "s2_v",
          "label": "Solid 2 volume displaced (V)",
          "unit": "mL",
          "placeholder": "40",
          "sample": 40
        }
      ],
      "calculations": [
        {
          "id": "l1_tap",
          "label": "Solid 1 loss (tap)",
          "unit": "N",
          "formula": "s1_air - s1_tap"
        },
        {
          "id": "l1_salt",
          "label": "Solid 1 loss (salty)",
          "unit": "N",
          "formula": "s1_air - s1_salt"
        },
        {
          "id": "l2_tap",
          "label": "Solid 2 loss (tap)",
          "unit": "N",
          "formula": "s2_air - s2_tap"
        },
        {
          "id": "l2_salt",
          "label": "Solid 2 loss (salty)",
          "unit": "N",
          "formula": "s2_air - s2_salt"
        }
      ],
      "qualitative": [
        {
          "id": "greater",
          "label": "Greater buoyant force occurs in",
          "options": [
            "Strongly salty water (denser)",
            "Tap water"
          ],
          "answer": "Strongly salty water (denser)"
        }
      ]
    },
    "results": [
      "Loss in weight equals weight of displaced liquid for both solids in both liquids.",
      "For Solid 1: tap loss = {l1_tap} N < salty loss = {l1_salt} N. Larger liquid density produces greater buoyant force."
    ],
    "precautions": [
      "Use silk thread rather than cotton thread.",
      "Solid must be non-porous and denser than both liquids.",
      "Hold spring balance vertically and check zero mark.",
      "Read lower meniscus at eye level without air bubbles."
    ],
    "sourcesOfError": [
      "Uneven balance graduations, impurities altering density, thread absorbing water."
    ],
    "teacherNotes": [
      "Similar to Experiment 36 — students may do either one.",
      "Use silk thread instead of cotton; for light solids attach a sinker.",
      "If salty water density is unknown, students can dissolve known salt mass in known water volume."
    ],
    "applications": [
      "This method can determine the density of any unknown liquid!"
    ],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Do you observe a difference in weight-loss readings between tap water and strongly salty water?",
        "a": "Yes — weight loss (buoyant force) is noticeably greater in strongly salty water than in tap water for the exact same solid."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is it easier to swim in sea-water than in a swimming pool or river?",
        "a": "Sea water has higher density due to dissolved salts, generating greater upward buoyant force that supports the swimmer's body more easily."
      },
      {
        "type": "short",
        "source": "end",
        "q": "In which liquid — glycerine or kerosene — will loss in weight be more?",
        "a": "Glycerine (density ~1.26 g/mL), because it is much denser than kerosene (~0.81 g/mL)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How can you perform this experiment for a solid lighter than water?",
        "a": "Tie a heavy sinker to the light solid so the combined assembly sinks completely, and subtract the sinker's separately measured weight loss and displaced volume."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What are the limitations of this experiment?",
        "a": "Fails for porous solids (absorb liquid), solids soluble in the liquid, or solids less dense than the liquid (without a sinker)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How would you find an unknown liquid's density using this method?",
        "a": "Measure apparent weight loss of the same solid in water (W_water) and in the unknown liquid (W_liq). Then ρ_liq = (W_liq / W_water) × ρ_water."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How will you select a solid to use with glycerine instead of water?",
        "a": "The solid must be insoluble in glycerine, non-porous, and have density greater than glycerine (> 1.26 g/mL) so it sinks."
      }
    ],
    "examGuide": {
      "topics": [
        "Relative density of unknown liquid via Archimedes",
        "Dead Sea flotation",
        "Apparent weight in falling elevator"
      ],
      "extraFormulas": [
        {
          "label": "Unknown Liquid Density",
          "expr": "ρ_liquid = (Loss in liquid / Loss in water) × ρ_water"
        }
      ],
      "deepNotes": [
        "You don't even need the solid's volume to find an unknown liquid's density! Just weigh solid in air (W₀), in water (W_w), and in liquid (W_l). Then RD = (W₀ − W_l) / (W₀ − W_w).",
        "In a freely falling elevator (g_eff = 0), buoyant force becomes ZERO — nothing floats or sinks relative to the water!"
      ],
      "traps": [
        "Adding salt to water raises density, so a floating ship rises slightly higher (draws less depth) entering ocean water from a freshwater river."
      ],
      "viva": [
        {
          "q": "A solid loses 40 gf in water and 50 gf in an unknown liquid. Find the liquid's density.",
          "a": "ρ = (50/40) × 1000 = 1250 kg/m³ (1.25 g/mL)."
        }
      ]
    }
  },
  {
    "id": 38,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Cooling Curve (θ–t Graph)",
    "title": "Temperature–Time Graph for a Hot Object Cooling",
    "aim": "To plot temperature–time graph for a hot object as it cools.",
    "simType": "cooling_curve",
    "simConfig": {
      "roomTemp": 25,
      "points": [
        [
          0,
          65
        ],
        [
          1,
          59
        ],
        [
          2,
          54
        ],
        [
          3,
          50
        ],
        [
          4,
          46
        ],
        [
          5,
          43
        ],
        [
          6,
          40
        ],
        [
          8,
          36
        ],
        [
          10,
          33
        ],
        [
          12,
          31
        ],
        [
          14,
          30
        ]
      ]
    },
    "theory": [
      "A hot object loses heat to its surroundings via radiation, convection, and conduction.",
      "The rate of loss of heat depends on the temperature difference (θ = θ₂ − θ₁) between the hot object and its surroundings — cooling is fast when hot and slows down exponentially as it approaches room temperature."
    ],
    "formulas": [
      {
        "label": "Temperature Difference",
        "expr": "θ = θ₂ (water) − θ₁ (room temperature)"
      }
    ],
    "materials": [
      {
        "id": "calorimeter",
        "label": "Calorimeter (500 mL) with stirrer & 2-holed lid",
        "kind": "apparatus"
      },
      {
        "id": "thermometer",
        "label": "Thermometer (−10 °C to 110 °C)",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      },
      {
        "id": "burner",
        "label": "Burner + tripod + wire gauze + lab stand",
        "kind": "apparatus"
      },
      {
        "id": "water",
        "label": "Water (300 mL)",
        "kind": "chemical"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Record room temperature θ₁ with thermometer in air",
        "requires": "thermometer"
      },
      {
        "id": "c2",
        "text": "Fill calorimeter with 300 mL water & cover with 2-holed lid + stirrer",
        "requires": "calorimeter"
      },
      {
        "id": "c3",
        "text": "Heat water on tripod/wire gauze until ~40 °C above room temp",
        "requires": "burner"
      },
      {
        "id": "c4",
        "text": "Start stop-watch ready to record cooling curve",
        "requires": "stopwatch"
      }
    ],
    "procedure": [
      "Record room temperature θ₁ (e.g. 25 °C).",
      "Heat 300 mL water in calorimeter to ~40 °C above room temperature (~65 °C). Stop heating and place on insulating stand.",
      "Stir gently and continuously; record temperature every 1 minute (then every 2 min once within 10 °C of room temp).",
      "Plot temperature difference θ vs time t with a smooth curve and capture the graph!"
    ],
    "observations": {
      "captureImage": true,
      "imagePrompt": "Captured smooth cooling curve (θ–t graph)",
      "numeric": [
        {
          "id": "t_room",
          "label": "Room temperature (θ₁)",
          "unit": "°C",
          "placeholder": "25",
          "sample": 25
        },
        {
          "id": "t_start",
          "label": "Initial hot water temp (θ₂ at t=0)",
          "unit": "°C",
          "placeholder": "65",
          "sample": 65
        },
        {
          "id": "t_end",
          "label": "Final temp (at t=14 min)",
          "unit": "°C",
          "placeholder": "30",
          "sample": 30
        }
      ],
      "calculations": [
        {
          "id": "theta0",
          "label": "Initial excess temp θ = θ₂ − θ₁",
          "unit": "°C",
          "formula": "t_start - t_room"
        },
        {
          "id": "drop",
          "label": "Total temperature drop",
          "unit": "°C",
          "formula": "t_start - t_end"
        }
      ],
      "qualitative": [
        {
          "id": "rate",
          "label": "How does cooling rate behave over time?",
          "options": [
            "Fast initially, then slows near room temp",
            "Constant straight-line drop",
            "Slow initially, then speeds up"
          ],
          "answer": "Fast initially, then slows near room temp"
        }
      ]
    },
    "results": [
      "The cooling curve (θ vs t) is a smooth curve — steeper initially (nearly parallel to y-axis = rapid cooling) and flattening as it approaches room temperature (nearly parallel to x-axis = slow cooling)."
    ],
    "precautions": [
      "Start initial hot water temperature ~40 °C above room temperature.",
      "Stir water gently throughout for uniform temperature.",
      "Keep calorimeter properly covered with lid to minimize evaporation/convection loss.",
      "Draw a smooth continuous curve passing evenly through points."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Blackening the outer calorimeter surface reduces erratic cooling by conduction/reflection; a painted beaker may substitute.",
      "Complete Experiments 32 or 33 first for graph plotting practice."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Why does temperature fall rapidly when we start reading hot water?",
        "a": "Because the temperature difference (θ₂ − θ₁) between hot water and surroundings is largest at the beginning, causing the fastest rate of heat loss."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why is the calorimeter covered with a lid?",
        "a": "To minimise heat loss by evaporation and convection currents."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why keep the calorimeter on an insulating surface?",
        "a": "To prevent heat loss by conduction into the table top."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why does cooling slow down as water approaches room temperature?",
        "a": "Because the excess temperature difference θ decreases, reducing the rate of heat loss."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why prefer a calorimeter blackened outside?",
        "a": "Black surfaces are good emitters of thermal radiation, promoting uniform radiative cooling."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If a θ–t graph is parallel to the time axis, what would you infer?",
        "a": "Temperature stays constant (no net cooling — e.g., already at room temperature, or heat supplied at same rate as lost)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What would a curve parallel to the temperature axis infer?",
        "a": "Instantaneous temperature change in zero time — physically impossible."
      }
    ],
    "examGuide": {
      "topics": [
        "Newton's Law of Cooling",
        "Modes of heat transfer (conduction, convection, radiation)",
        "Blackbody emitter/absorber"
      ],
      "extraFormulas": [
        {
          "label": "Newton's Law of Cooling",
          "expr": "−dT/dt = k (T − T_surroundings)  (exponential decay!)"
        }
      ],
      "deepNotes": [
        "Cooling rate depends on EXCESS temperature (T − T₀): a cup cooling from 80→75 °C takes FAR LESS time than from 45→40 °C (assuming T₀ = 25 °C).",
        "Classic VVM coffee question: Should you pour cold milk into hot coffee NOW or wait 5 minutes before drinking? Wait 5 minutes first! Black hot coffee loses heat faster while hottest, so it cools down more overall."
      ],
      "traps": [
        "Heat transfer inside a vacuum flask (thermos): Vacuum stops conduction & convection; silvered walls reflect radiation!"
      ],
      "viva": [
        {
          "q": "If water cools from 70 °C to 60 °C in 5 min (room 25 °C), will 60→50 °C take less, equal, or more than 5 min?",
          "a": "MORE than 5 minutes, because the excess temperature difference is smaller."
        }
      ]
    }
  },
  {
    "id": 39,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Pendulum: Effect of Amplitude",
    "title": "Effect of Amplitude on Time Period of a Simple Pendulum",
    "aim": "To study the effect of amplitude on the time period of a simple pendulum.",
    "simType": "pendulum",
    "simConfig": {
      "mode": "amplitude",
      "fixedLengthCm": 100,
      "bobRadiusCm": 1.2,
      "amplitudesCm": [
        4,
        8,
        12,
        16,
        20,
        25
      ]
    },
    "theory": [
      "A simple pendulum consists of a heavy metallic spherical bob suspended by a light inextensible thread from a rigid support.",
      "Time period (T) is the time for one complete to-and-fro oscillation. Amplitude (a) is the maximum displacement from the mean position O.",
      "For small angular displacements (θ ≤ 10°), T is independent of amplitude; for larger angles, T increases slightly with amplitude."
    ],
    "formulas": [
      {
        "label": "Effective Length",
        "expr": "L = l (thread + hook) + r (bob radius)"
      },
      {
        "label": "Time Period",
        "expr": "T = t / n   (for n = 10 oscillations)"
      }
    ],
    "materials": [
      {
        "id": "stand",
        "label": "Heavy iron stand + split cork",
        "kind": "apparatus"
      },
      {
        "id": "thread",
        "label": "Inextensible thread (~1.5 m)",
        "kind": "apparatus"
      },
      {
        "id": "bob",
        "label": "Metallic spherical bob",
        "kind": "apparatus"
      },
      {
        "id": "protractor",
        "label": "Large protractor & meter scale",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Clamp split cork horizontally on heavy iron stand",
        "requires": "stand"
      },
      {
        "id": "c2",
        "text": "Tie bob to inextensible thread & adjust effective length L = 1.0 m",
        "requires": "bob"
      },
      {
        "id": "c3",
        "text": "Fix large protractor below cork (90° aligned vertically)",
        "requires": "protractor"
      },
      {
        "id": "c4",
        "text": "Check least count of stop-watch (turn off fans!)",
        "requires": "stopwatch"
      }
    ],
    "procedure": [
      "Keep effective length L fixed at 100 cm (1.00 m).",
      "Select amplitudes a = 4, 8, 12, 16, 20, and 25 cm (noting corresponding angle θ on protractor).",
      "Release bob gently WITHOUT pushing, start the stopwatch as it passes mean position O, and measure time t for n = 10 oscillations.",
      "Compute T = t/10 and observe T remains nearly constant (~2.01 s) for small angles (θ ≤ 10°), increasing slightly at large angles!"
    ],
    "observations": {
      "numeric": [
        {
          "id": "t_4",
          "label": "a = 4 cm (~2.3°): time for 10 osc (t)",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        },
        {
          "id": "t_8",
          "label": "a = 8 cm (~4.6°): time for 10 osc (t)",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        },
        {
          "id": "t_16",
          "label": "a = 16 cm (~9.2°): time for 10 osc (t)",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        },
        {
          "id": "t_25",
          "label": "a = 25 cm (~14.5°): time for 10 osc (t)",
          "unit": "s",
          "placeholder": "20.3",
          "sample": 20.3
        }
      ],
      "calculations": [
        {
          "id": "T_4",
          "label": "Period T at a = 4 cm",
          "unit": "s",
          "formula": "t_4 / 10"
        },
        {
          "id": "T_8",
          "label": "Period T at a = 8 cm",
          "unit": "s",
          "formula": "t_8 / 10"
        },
        {
          "id": "T_16",
          "label": "Period T at a = 16 cm",
          "unit": "s",
          "formula": "t_16 / 10"
        },
        {
          "id": "T_25",
          "label": "Period T at a = 25 cm",
          "unit": "s",
          "formula": "t_25 / 10"
        }
      ],
      "qualitative": [
        {
          "id": "dep",
          "label": "For small amplitudes (θ ≤ 10°), T is",
          "options": [
            "Independent of amplitude",
            "Directly proportional to amplitude"
          ],
          "answer": "Independent of amplitude"
        }
      ]
    },
    "results": [
      "For small amplitudes (θ ≤ 10°), time period T stays virtually constant ({T_4} s, {T_8} s, {T_16} s) — independent of amplitude.",
      "For larger amplitudes (e.g. a = 25 cm, θ ≈ 14.5°), T increases slightly ({T_25} s)."
    ],
    "precautions": [
      "Keep effective length and bob mass constant throughout.",
      "Use thin, light, strong, inextensible thread without kinks.",
      "Clamp split cork with lower face horizontal on rigid heavy stand.",
      "Bob must not touch table edge; release gently without pushing.",
      "Switch off fans to prevent air disturbance.",
      "Start counting oscillations as the bob crosses mean position O."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Values of bob diameter/radius and hook length may be supplied.",
      "Measure small number of oscillations (n = 10) before air damping shrinks amplitude too much.",
      "A cardboard protractor can be improvised."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "How does time period vary with amplitude for fixed length?",
        "a": "Independent for small angles (θ ≤ 10°); increases slightly at larger angular displacements."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Does amplitude remain constant after 10 oscillations?",
        "a": "No, it gradually decreases due to air resistance and friction at the suspension point."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Lab vs vacuum — which gives better pendulum results?",
        "a": "Vacuum, because air drag/damping is eliminated so oscillations maintain nearly constant amplitude longer."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What makes a pendulum oscillate after displacement?",
        "a": "The restoring force (component of gravity mg sin θ directed back toward the mean position)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What causes oscillations to die out?",
        "a": "Air resistance (drag) and friction at the point of suspension (split cork)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What happens if bob touches table edge?",
        "a": "It loses energy, changes path abruptly, and destroys the accuracy of time period measurements."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why time 10 oscillations instead of 1?",
        "a": "Human reaction-time error at start/stop is divided across 10 oscillations, drastically reducing percentage error."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Where are speed, KE, and PE minimum and maximum?",
        "a": "At mean position O: speed & KE are maximum, PE is minimum. At extreme points A/B: speed & KE are zero (min), PE is maximum."
      },
      {
        "type": "short",
        "source": "end",
        "q": "When would the time period of a simple pendulum become infinite?",
        "a": "When g = 0 (free-fall / zero-gravity space) or if length L → ∞."
      }
    ],
    "examGuide": {
      "topics": [
        "SHM restoring force & small-angle approximation",
        "Energy exchange (KE ↔ PE)",
        "Large-angle period correction"
      ],
      "extraFormulas": [
        {
          "label": "SHM Period (small θ)",
          "expr": "T = 2π √(L/g)"
        },
        {
          "label": "Large-Angle Correction",
          "expr": "T ≈ T₀ (1 + θ²/16 + ...)   [θ in radians]"
        }
      ],
      "deepNotes": [
        "Why is T independent of amplitude only for small angles? Because the exact restoring torque is proportional to sin θ, and sin θ ≈ θ holds accurately only when θ ≤ 10° (0.17 rad). At θ = 60°, period increases by ~7.3%!",
        "During one oscillation, KE and PE exchange TWICE per cycle (frequency of KE/PE = 2 × frequency of pendulum!)."
      ],
      "traps": [
        "Total oscillation = extreme A → mean O → extreme B → mean O → extreme A (4 quarter-swings!)."
      ],
      "viva": [
        {
          "q": "What is the frequency of kinetic energy oscillation of a pendulum with time period 2 s?",
          "a": "f_pendulum = 0.5 Hz, so KE peaks twice per cycle → f_KE = 1.0 Hz."
        }
      ]
    }
  },
  {
    "id": 40,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Pendulum: Effect of Length (L–T²)",
    "title": "Variation of Time Period with Length of Pendulum",
    "aim": "To study the variation in time period of a simple pendulum with its length.",
    "simType": "pendulum",
    "simConfig": {
      "mode": "length",
      "lengthsCm": [
        40,
        60,
        80,
        100,
        120
      ],
      "fixedAmplitudeCm": 8
    },
    "theory": [
      "The time period of a simple pendulum depends directly on its effective length L.",
      "Plotting effective length L along x-axis and T² along y-axis produces a straight line passing through the origin — proving T² ∝ L, i.e., T ∝ √L."
    ],
    "formulas": [
      {
        "label": "Time Period Relation",
        "expr": "T ∝ √L   ⇒   T² ∝ L   (straight line through origin)"
      },
      {
        "label": "Exact Formula",
        "expr": "T = 2π √(L / g)"
      }
    ],
    "materials": [
      {
        "id": "stand",
        "label": "Heavy iron stand + split cork",
        "kind": "apparatus"
      },
      {
        "id": "thread",
        "label": "Inextensible thread (~1.5 m)",
        "kind": "apparatus"
      },
      {
        "id": "bob",
        "label": "Metallic pendulum bob",
        "kind": "apparatus"
      },
      {
        "id": "protractor",
        "label": "Large protractor & meter scale",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Clamp split cork horizontally on heavy iron stand",
        "requires": "stand"
      },
      {
        "id": "c2",
        "text": "Suspend bob on thread; measure L = l + r with meter scale",
        "requires": "bob"
      },
      {
        "id": "c3",
        "text": "Fix protractor to keep angular displacement ≤ 10°",
        "requires": "protractor"
      },
      {
        "id": "c4",
        "text": "Check stop-watch least count & switch off fans",
        "requires": "stopwatch"
      }
    ],
    "procedure": [
      "Keep amplitude small (θ ≤ 10°) and bob mass constant.",
      "Test effective lengths L = 40, 60, 80, 100, and 120 cm.",
      "Time n = 10 oscillations for each length, compute T = t/10 and T².",
      "Confirm L vs T² forms a straight line through the origin (L/T² constant ≈ 24.8 cm/s²)."
    ],
    "observations": {
      "numeric": [
        {
          "id": "t_40",
          "label": "L = 40 cm (0.40 m): time for 10 osc",
          "unit": "s",
          "placeholder": "12.7",
          "sample": 12.7
        },
        {
          "id": "t_60",
          "label": "L = 60 cm (0.60 m): time for 10 osc",
          "unit": "s",
          "placeholder": "15.5",
          "sample": 15.5
        },
        {
          "id": "t_80",
          "label": "L = 80 cm (0.80 m): time for 10 osc",
          "unit": "s",
          "placeholder": "18.0",
          "sample": 18.0
        },
        {
          "id": "t_100",
          "label": "L = 100 cm (1.00 m): time for 10 osc",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        },
        {
          "id": "t_120",
          "label": "L = 120 cm (1.20 m): time for 10 osc",
          "unit": "s",
          "placeholder": "22.0",
          "sample": 22.0
        }
      ],
      "calculations": [
        {
          "id": "t2_40",
          "label": "T² at L = 0.40 m",
          "unit": "s²",
          "formula": "(t_40/10)2"
        },
        {
          "id": "t2_80",
          "label": "T² at L = 0.80 m",
          "unit": "s²",
          "formula": "(t_80/10)2"
        },
        {
          "id": "t2_100",
          "label": "T² at L = 1.00 m",
          "unit": "s²",
          "formula": "(t_100/10)2"
        },
        {
          "id": "ratio_100",
          "label": "L/T² at 1.00 m (g ≈ 4π²L/T²)",
          "unit": "m/s²",
          "formula": "1.0 / ((t_100/10)2)"
        }
      ],
      "qualitative": [
        {
          "id": "graph_shape",
          "label": "Shape of L vs T² graph",
          "options": [
            "Straight line through origin",
            "Horizontal line"
          ],
          "answer": "Straight line through origin"
        }
      ]
    },
    "results": [
      "The graph between L and T² is a straight line passing through the origin (T² at 0.4 m ≈ {t2_40} s², 0.8 m ≈ {t2_80} s², 1.0 m ≈ {t2_100} s²), proving T ∝ √L."
    ],
    "precautions": [
      "Keep thread light, strong, inextensible, kink-free.",
      "Support must be rigid with horizontal split cork lower face.",
      "Amplitude must stay small (≤ 10°) and released gently without pushing.",
      "Switch off fans; begin counting at mean position O."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Bob radius and hook length may be provided.",
      "Use n = 10 oscillations before damping shrinks amplitude."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Define mean position of a simple pendulum.",
        "a": "The equilibrium position at which the bob hangs vertically at rest when undisturbed."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why does amplitude decrease over time?",
        "a": "Air resistance and friction at the suspension point dissipate mechanical energy."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which oscillates longer: in air or vacuum?",
        "a": "In vacuum (zero air drag)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why should amplitude be small?",
        "a": "So that sin θ ≈ θ holds, keeping oscillations simple harmonic and T independent of amplitude."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Would time period measurement be more accurate with a long or short thread?",
        "a": "A long thread — its longer time period reduces the relative percentage error caused by human stopwatch reaction time."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the shape of the graph plotted between L and T (not T²)?",
        "a": "A parabolic curve opening along the L-axis (since L ∝ T²)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "When does time period become infinite?",
        "a": "In weightlessness (g = 0) or if length L → ∞."
      }
    ],
    "examGuide": {
      "topics": [
        "Seconds pendulum (L ≈ 0.994 m)",
        "Measuring g from L–T² slope",
        "Temperature / thermal expansion effect on clock"
      ],
      "extraFormulas": [
        {
          "label": "Gravity from Slope",
          "expr": "g = 4π² × (Slope of L vs T²)  =  4π² / (Slope of T² vs L)"
        },
        {
          "label": "Seconds Pendulum (T = 2 s)",
          "expr": "L = g / π² ≈ 0.993 m ≈ 1 m"
        }
      ],
      "deepNotes": [
        "A SECONDS PENDULUM has time period T = 2.0 s (1 second each way — 'tick' and 'tock'!) and length ≈ 99.3 cm on Earth. On the Moon (g/6), a seconds pendulum would only be ~16.5 cm long!",
        "Summer vs Winter: In summer, a brass pendulum rod expands (L ↑) → T ↑ → clock runs SLOW (loses time!). In winter, it contracts → runs FAST!"
      ],
      "traps": [
        "To DOUBLE the time period T, you must QUADRUPLE the length L (T ∝ √L → 4L gives 2T)."
      ],
      "viva": [
        {
          "q": "If a pendulum's effective length increases by 4 times, what happens to its time period?",
          "a": "T doubles (√4 = 2)."
        }
      ]
    }
  },
  {
    "id": 41,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Pendulum: Effect of Mass",
    "title": "Effect of Mass on Time Period of a Simple Pendulum",
    "aim": "To study the effect of mass on the time period of a simple pendulum.",
    "simType": "pendulum",
    "simConfig": {
      "mode": "mass",
      "fixedLengthCm": 100,
      "bobs": [
        {
          "id": "b1",
          "label": "Bob 1 (Aluminium — 25 g)",
          "massG": 25,
          "r": 1.3,
          "color": "#cbd5e1"
        },
        {
          "id": "b2",
          "label": "Bob 2 (Iron — 65 g)",
          "massG": 65,
          "r": 1.3,
          "color": "#64748b"
        },
        {
          "id": "b3",
          "label": "Bob 3 (Brass — 100 g)",
          "massG": 100,
          "r": 1.3,
          "color": "#d4a64a"
        }
      ]
    },
    "theory": [
      "Although gravitational restoring force pulling a pendulum back increases proportionally with bob mass (F = mg sin θ), inertia resisting acceleration also increases proportionally with mass (a = F/m = g sin θ).",
      "Thus mass cancels out completely, making the time period T independent of the bob's mass."
    ],
    "formulas": [
      {
        "label": "Effective Length (kept SAME)",
        "expr": "L = l + r + h = constant"
      },
      {
        "label": "Time Period",
        "expr": "T = t / n  (independent of bob mass m)"
      }
    ],
    "materials": [
      {
        "id": "stand",
        "label": "Heavy iron stand + split cork",
        "kind": "apparatus"
      },
      {
        "id": "thread",
        "label": "Inextensible thread (~1.5 m)",
        "kind": "apparatus"
      },
      {
        "id": "bobs",
        "label": "Three metallic spherical bobs (m₁, m₂, m₃)",
        "kind": "apparatus"
      },
      {
        "id": "protractor",
        "label": "Large protractor & meter scale",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Clamp split cork horizontally on heavy iron stand",
        "requires": "stand"
      },
      {
        "id": "c2",
        "text": "Arrange 3 bobs of different masses (m₁, m₂, m₃)",
        "requires": "bobs"
      },
      {
        "id": "c3",
        "text": "Measure total L = l + r + h = 100 cm carefully for each bob",
        "requires": "protractor"
      },
      {
        "id": "c4",
        "text": "Check stop-watch least count & turn off fans",
        "requires": "stopwatch"
      }
    ],
    "procedure": [
      "Keep total effective length L = 100 cm IDENTICAL for all three bobs (adjusting thread length for any difference in bob radius r + hook h).",
      "Swing Bob 1 (25 g), Bob 2 (65 g), and Bob 3 (100 g) at small amplitude (≤ 10°).",
      "Time n = 10 oscillations for each bob and compare their time periods T!"
    ],
    "observations": {
      "numeric": [
        {
          "id": "t_b1",
          "label": "Bob 1 (25 g): time for 10 osc",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        },
        {
          "id": "t_b2",
          "label": "Bob 2 (65 g): time for 10 osc",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        },
        {
          "id": "t_b3",
          "label": "Bob 3 (100 g): time for 10 osc",
          "unit": "s",
          "placeholder": "20.1",
          "sample": 20.1
        }
      ],
      "calculations": [
        {
          "id": "T1",
          "label": "Period T₁ (25 g)",
          "unit": "s",
          "formula": "t_b1 / 10"
        },
        {
          "id": "T2",
          "label": "Period T₂ (65 g)",
          "unit": "s",
          "formula": "t_b2 / 10"
        },
        {
          "id": "T3",
          "label": "Period T₃ (100 g)",
          "unit": "s",
          "formula": "t_b3 / 10"
        }
      ],
      "qualitative": [
        {
          "id": "dep",
          "label": "Does time period T depend on bob mass?",
          "options": [
            "No — independent of mass",
            "Yes — heavier bob swings faster"
          ],
          "answer": "No — independent of mass"
        }
      ]
    },
    "results": [
      "All three bobs of different masses produce virtually identical time periods (T₁ = {T1} s, T₂ = {T2} s, T₃ = {T3} s). Therefore, the time period of a simple pendulum does NOT depend on its mass."
    ],
    "precautions": [
      "Keep total effective length L strictly equal for every bob.",
      "Use strong inextensible thread so heavier bobs do not stretch it.",
      "Keep amplitude small, release gently without push, switch off fans."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Different materials may be used for the three bobs.",
      "Avoid excessively heavy bobs (thread may break or pivot friction increases).",
      "Alternatively, a single small bowl filled with varying masses keeps length constant easily."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "end",
        "q": "Does the time period of a simple pendulum depend on the mass of the bob?",
        "a": "No. T = 2π√(L/g) is completely independent of bob mass."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Does it depend on the size or shape of the bob?",
        "a": "Only indirectly if changing size/shape shifts the centre of mass (thus altering effective length L) or increases air drag significantly. For fixed L in vacuum, T is independent of size and shape."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Compare time periods of two equal-length pendulums of different masses in equal air resistance.",
        "a": "Their time periods are equal (identical L and g)."
      }
    ],
    "examGuide": {
      "topics": [
        "Equivalence principle (inertia cancels gravity)",
        "Effective centre of mass with hollow/filled bob",
        "Water leaking from hollow bob"
      ],
      "extraFormulas": [
        {
          "label": "Why Mass Cancels",
          "expr": "F = −mg sinθ = ma  ⇒  a = −g sinθ  (NO mass term!)"
        }
      ],
      "deepNotes": [
        "SUPER FAMOUS OLYMPIAD TRAP: A hollow sphere filled with water swings as a pendulum with a tiny leak at the bottom. As water drains out, the centre of mass FIRST moves DOWN (L ↑ → T ↑!), then when completely empty, CM snaps BACK to the geometric centre (L ↓ → T returns to original value!).",
        "Same trick: If a child sitting on a swing STANDS UP, CM moves UP → effective length L ↓ → time period T DECREASES (swings faster!)."
      ],
      "traps": [
        "If bob radius changes when swapping bobs, always measure L to the CENTRE of the bob (not the bottom of the thread!)."
      ],
      "viva": [
        {
          "q": "A girl swinging while seated stands up. Does her swing speed up or slow down?",
          "a": "Speeds up! Her centre of mass rises, reducing effective length L, so T decreases."
        }
      ]
    }
  },
  {
    "id": 42,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Transverse Pulse in String",
    "title": "Speed of a Transverse Pulse in a Stretched String",
    "aim": "To determine the speed of a transverse pulse propagated through a stretched string.",
    "simType": "wave_pulse",
    "simConfig": {
      "mode": "transverse",
      "lengths": [
        {
          "l": 4,
          "speed": 8.0
        },
        {
          "l": 6,
          "speed": 9.6
        },
        {
          "l": 8,
          "speed": 10.8
        }
      ]
    },
    "theory": [
      "A pulse is a short-lived disturbance travelling through a medium. In a transverse pulse, particles of the medium vibrate perpendicular (at right angles) to the direction of pulse travel.",
      "A pulse created by jerking one end of a stretched string reflects back and forth between the fixed ends until damped out. Speed v = l / T where T = t / n."
    ],
    "formulas": [
      {
        "label": "Pulse Speed",
        "expr": "v = l / T   where   T = t / n"
      }
    ],
    "materials": [
      {
        "id": "string",
        "label": "10 m tightly knit cotton string / rope (~0.5 cm dia)",
        "kind": "apparatus"
      },
      {
        "id": "meter_scale",
        "label": "Meter scale / measuring tape",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Tie one end of string to fixed wall hook/door handle",
        "requires": "string"
      },
      {
        "id": "c2",
        "text": "Measure stretched length l with meter scale (no floor contact!)",
        "requires": "meter_scale"
      },
      {
        "id": "c3",
        "text": "Check stop-watch least count (start from zero!)",
        "requires": "stopwatch"
      }
    ],
    "procedure": [
      "Choose length l₁ (4 m), l₂ (6 m), or l₃ (8 m); ensure string does not touch any surface in the middle.",
      "Give a quick horizontal jerk to launch a single transverse hump pulse.",
      "Use the live stopwatch to measure time t for n = 4 journeys (back and forth twice) as it reflects off both ends.",
      "Compute T = t/n and v = l/T for each length."
    ],
    "observations": {
      "numeric": [
        {
          "id": "l1",
          "label": "Trial 1: Length l₁",
          "unit": "m",
          "placeholder": "4",
          "sample": 4
        },
        {
          "id": "t1",
          "label": "Trial 1: Time for n=4 journeys",
          "unit": "s",
          "placeholder": "2.0",
          "sample": 2.0
        },
        {
          "id": "l2",
          "label": "Trial 2: Length l₂",
          "unit": "m",
          "placeholder": "6",
          "sample": 6
        },
        {
          "id": "t2",
          "label": "Trial 2: Time for n=4 journeys",
          "unit": "s",
          "placeholder": "2.5",
          "sample": 2.5
        },
        {
          "id": "l3",
          "label": "Trial 3: Length l₃",
          "unit": "m",
          "placeholder": "8",
          "sample": 8
        },
        {
          "id": "t3",
          "label": "Trial 3: Time for n=4 journeys",
          "unit": "s",
          "placeholder": "2.96",
          "sample": 2.96
        }
      ],
      "calculations": [
        {
          "id": "v1",
          "label": "Speed v₁ = l₁ / (t₁/4)",
          "unit": "m/s",
          "formula": "l1 / (t1/4)"
        },
        {
          "id": "v2",
          "label": "Speed v₂ = l₂ / (t₂/4)",
          "unit": "m/s",
          "formula": "l2 / (t2/4)"
        },
        {
          "id": "v3",
          "label": "Speed v₃ = l₃ / (t₃/4)",
          "unit": "m/s",
          "formula": "l3 / (t3/4)"
        }
      ],
      "qualitative": [
        {
          "id": "ptype",
          "label": "Nature of pulse generated",
          "options": [
            "Transverse (perpendicular disturbance)",
            "Longitudinal (parallel disturbance)"
          ],
          "answer": "Transverse (perpendicular disturbance)"
        }
      ]
    },
    "results": [
      "Speeds of the transverse pulse along the string are v₁ = {v1} m/s (at l₁), v₂ = {v2} m/s (at l₂), and v₃ = {v3} m/s (at l₃). Speed varies with string tension and mass per unit length."
    ],
    "precautions": [
      "Do not stretch the string too tightly (some slight sag keeps speed observable).",
      "Do not let any middle portion touch a surface (energy gets absorbed quickly).",
      "Ensure string has no knots or kinks.",
      "Start counting from zero simultaneously with pulse creation."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Perform in groups of 2–3 students inside a hall/gallery with fans switched off.",
      "Speed v = √(T / μ) — proportional to √tension and inversely proportional to √(mass per unit length)."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Does the pulse reflect back from both fixed ends? Why must the middle NOT touch any surface?",
        "a": "Yes — it reflects back and forth (inverting at fixed ends) until damped out. Touching any surface absorbs pulse energy rapidly, causing the pulse to die out quickly."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What is the difference between a pulse and a wave?",
        "a": "A pulse is a single, short-lived disturbance; a wave is a continuous, repetitive periodic sequence of disturbances."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Is the pulse transverse or longitudinal? Can a longitudinal pulse travel in a string (toy telephone)?",
        "a": "The jerk pulse is transverse. Yes, a longitudinal pulse can travel in a taut string when sound vibrates the string along its length (as in a cup-and-string telephone)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why prefer a longer string?",
        "a": "A longer travel path gives a longer measurable time interval, reducing stopwatch reaction-time error."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why do we NOT average speeds obtained at different string lengths?",
        "a": "Because changing string length changes the stretching tension (and sag), which changes the true physical speed of the pulse for each length."
      }
    ],
    "examGuide": {
      "topics": [
        "Linear mass density (μ = m/L) — HIGH-YIELD PREVIOUS YEAR!",
        "Wave speed vs tension (v = √(T/μ))",
        "Diameter & material density scaling",
        "Fixed-end phase inversion (π rad)",
        "Standing waves & harmonics"
      ],
      "extraFormulas": [
        {
          "label": "Linear Mass Density (μ)",
          "expr": "μ = m / L   [SI unit: kg/m]   =  ρ × A = ρ × πr²"
        },
        {
          "label": "Transverse Wave Speed on String",
          "expr": "v = √(T / μ)  =  √(T / (m/L))"
        },
        {
          "label": "Fundamental Standing Wave",
          "expr": "f₁ = v / (2L) = (1/2L) √(T/μ)"
        },
        {
          "label": "Wave Equation",
          "expr": "v = f × λ   (frequency f is set by source!)"
        }
      ],
      "deepNotes": [
        "★ LINEAR MASS DENSITY (μ): Defined as mass per unit length of the rope/string: μ = m / L (in kg/m). A thicker or denser rope has HIGHER μ (more inertia per metre), so a pulse travels SLOWER along it!",
        "★ EXACT SPEED FORMULA: v = √(T / μ), where T is stretching tension (in Newtons) and μ is linear mass density (kg/m). Example: if a 2 m rope weighs 0.2 kg, μ = 0.2/2 = 0.1 kg/m. Under tension T = 10 N, v = √(10/0.1) = √100 = 10 m/s!",
        "★ SCALING SHORTCUTS (VVM favourites!): (1) Tension × 4 → speed × 2. (2) Mass/length μ × 4 → speed ÷ 2. (3) Same material, rope RADIUS × 2 → area πr² × 4 → μ × 4 → speed ÷ 2! (4) Cut rope in half at same tension → μ stays the SAME (both m and L halve!), so speed v stays UNCHANGED!",
        "★ FIXED-END REFLECTION: When a transverse crest hits a rigidly tied wall/hook, it reflects INVERTED as a trough (phase change = π radians or 180°). At a FREE end, it reflects UPRIGHT (no phase change!).",
        "★ Why speed changed with length in the lab manual: Stretching the string longer increased tension T slightly while μ stayed constant — hence v = √(T/μ) increased!"
      ],
      "traps": [
        "Common trap: Does a rope pulse's speed depend on its AMPLITUDE (height of jerk)? No, for small amplitudes v = √(T/μ) is independent of amplitude!",
        "Don't confuse mass (m, kg) with linear mass density (μ = m/L, kg/m) or volume density (ρ = m/V, kg/m³)."
      ],
      "viva": [
        {
          "q": "A 4 m rope of mass 0.8 kg is pulled with tension 20 N. Find linear mass density μ and pulse speed v.",
          "a": "μ = 0.8 / 4 = 0.2 kg/m. v = √(T/μ) = √(20/0.2) = √100 = 10 m/s."
        },
        {
          "q": "Two identical-material strings have diameters 1 mm and 2 mm under the same tension. Find speed ratio v₁ : v₂.",
          "a": "μ ∝ d², so μ₂ = 4μ₁. Thus v₁/v₂ = √(μ₂/μ₁) = √4 = 2 → ratio is 2 : 1."
        },
        {
          "q": "When a crest pulse on a fixed-end rope hits the rigid wall, what shape reflects back?",
          "a": "An inverted trough (180° / π phase shift) due to Newton's third law reaction from the wall."
        }
      ]
    }
  },
  {
    "id": 43,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Longitudinal Pulse in Slinky",
    "title": "Speed of a Longitudinal Pulse in a Stretched Slinky",
    "aim": "To determine the speed of a longitudinal pulse propagated through a stretched slinky.",
    "simType": "wave_pulse",
    "simConfig": {
      "mode": "longitudinal",
      "lengths": [
        {
          "l": 3,
          "speed": 5.0
        },
        {
          "l": 4.5,
          "speed": 6.0
        },
        {
          "l": 6,
          "speed": 7.0
        }
      ]
    },
    "theory": [
      "In a longitudinal pulse, particles (coils) of the medium oscillate parallel to the direction in which the pulse travels.",
      "Compressing and quickly releasing a few coils of a stretched metal slinky sends alternating compressions (coils closer) and rarefactions (coils farther apart) travelling back and forth along the slinky."
    ],
    "formulas": [
      {
        "label": "Pulse Speed",
        "expr": "v = l / T   where   T = t / n"
      }
    ],
    "materials": [
      {
        "id": "slinky",
        "label": "Long metallic slinky",
        "kind": "apparatus"
      },
      {
        "id": "tape",
        "label": "Inextensible thread & measuring tape / meter scale",
        "kind": "apparatus"
      },
      {
        "id": "stopwatch",
        "label": "Stop-watch / stop-clock",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Fix one end of metallic slinky to rigid hook/handle",
        "requires": "slinky"
      },
      {
        "id": "c2",
        "text": "Stretch gently (~1 cm coil spacing) & measure length l",
        "requires": "tape"
      },
      {
        "id": "c3",
        "text": "Ensure coils are untangled, not touching floor; check stopwatch",
        "requires": "stopwatch"
      }
    ],
    "procedure": [
      "Stretch the metallic slinky gently until coils are ~1 cm apart (never over-stretch!).",
      "Gather a few coils near your hand toward you and quickly release them horizontally without pushing sideways.",
      "Observe the compression pulse travelling parallel to coil vibration, reflecting back and forth n = 4 journeys.",
      "Measure time t for n = 4 journeys across lengths l₁ = 3 m, l₂ = 4.5 m, l₃ = 6 m and compute v = l / (t/n)."
    ],
    "observations": {
      "numeric": [
        {
          "id": "l1",
          "label": "Trial 1: Length l₁",
          "unit": "m",
          "placeholder": "3.0",
          "sample": 3.0
        },
        {
          "id": "t1",
          "label": "Trial 1: Time for n=4 journeys",
          "unit": "s",
          "placeholder": "2.4",
          "sample": 2.4
        },
        {
          "id": "l2",
          "label": "Trial 2: Length l₂",
          "unit": "m",
          "placeholder": "4.5",
          "sample": 4.5
        },
        {
          "id": "t2",
          "label": "Trial 2: Time for n=4 journeys",
          "unit": "s",
          "placeholder": "3.0",
          "sample": 3.0
        },
        {
          "id": "l3",
          "label": "Trial 3: Length l₃",
          "unit": "m",
          "placeholder": "6.0",
          "sample": 6.0
        },
        {
          "id": "t3",
          "label": "Trial 3: Time for n=4 journeys",
          "unit": "s",
          "placeholder": "3.43",
          "sample": 3.43
        }
      ],
      "calculations": [
        {
          "id": "v1",
          "label": "Speed v₁",
          "unit": "m/s",
          "formula": "l1 / (t1/4)"
        },
        {
          "id": "v2",
          "label": "Speed v₂",
          "unit": "m/s",
          "formula": "l2 / (t2/4)"
        },
        {
          "id": "v3",
          "label": "Speed v₃",
          "unit": "m/s",
          "formula": "l3 / (t3/4)"
        }
      ],
      "qualitative": [
        {
          "id": "dir",
          "label": "Coil vibration vs pulse direction",
          "options": [
            "Parallel (longitudinal)",
            "Perpendicular (transverse)"
          ],
          "answer": "Parallel (longitudinal)"
        }
      ]
    },
    "results": [
      "Speeds of longitudinal compression pulse in the slinky are v₁ = {v1} m/s, v₂ = {v2} m/s, and v₃ = {v3} m/s — showing speed depends on the stretching tension/length."
    ],
    "precautions": [
      "Do not over-stretch the slinky (destroys elasticity).",
      "Ensure no coils touch any surface.",
      "Release gathered coils gently and quickly with no sideways jerk.",
      "Start counting from zero simultaneously with stopwatch."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Metallic slinky sustains pulses much longer than plastic slinky.",
      "Large sagging can be supported using light elastic threads (Fig. 43.5).",
      "Switch off fans to reduce air disturbance."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: Are coil motion and pulse motion in the same direction? Which type of pulse is this?",
        "a": "Yes — both lie along the axis of the slinky (back and forth), so it is a longitudinal pulse."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why find least count of stopwatch but not meter scale?",
        "a": "Stopwatch time intervals are very short (tenths of a second), so LC significantly impacts precision. Length l is several metres, where 1 mm error is negligible."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why must release of gathered coils be quick?",
        "a": "A quick release creates a sharp, distinct compression pulse that reflects cleanly multiple times."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How does a longitudinal pulse travel in a slinky?",
        "a": "Through alternating regions of compression (coils bunched close) and rarefaction (coils spread apart) propagating along the slinky axis."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What happens if a student moves the end sideways instead of releasing longitudinally?",
        "a": "A transverse pulse is created (coils move perpendicular to the propagation direction)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why measure time for a larger number of journeys?",
        "a": "Since pulse speed is high, timing multiple journeys increases total measured time and drastically lowers percentage stopwatch error."
      }
    ],
    "examGuide": {
      "topics": [
        "Linear mass density & elastic modulus (Bulk/Young's)",
        "Speed of sound in solids, liquids & gases",
        "Compression & rarefaction anatomy",
        "Slinky constant (k)"
      ],
      "extraFormulas": [
        {
          "label": "Speed in a Spring / Slinky",
          "expr": "v = L √(k / m)  =  √(kL / μ)   [k = spring constant]"
        },
        {
          "label": "Longitudinal Sound Speed",
          "expr": "Solids: √(Y/ρ)  |  Liquids: √(B/ρ)  |  Gases: √(γP/ρ)"
        },
        {
          "label": "Laplace Formula (Air)",
          "expr": "v_air ≈ 331 + 0.6 T(°C) m/s"
        }
      ],
      "deepNotes": [
        "For a stretched slinky of spring constant k, mass m, and stretched length L: tension T ≈ kL and linear mass density μ = m/L, so longitudinal pulse speed v ≈ √(kL / μ) = L √(k/m). Notice v increases LINEARLY with stretched length L!",
        "In sound waves (longitudinal!): Speed is FASTEST in solids (steel ~5100 m/s), slower in liquids (water ~1480 m/s), slowest in gases (air ~343 m/s at 20 °C), and ZERO in vacuum!",
        "One wavelength (λ) = distance between two consecutive compressions (or two rarefactions). Distance between adjacent compression and rarefaction = λ/2."
      ],
      "traps": [
        "Pressure change at constant temperature does NOT change speed of sound in an ideal gas (because P/ρ stays constant!). Temperature, humidity, and gas molar mass DO change speed."
      ],
      "viva": [
        {
          "q": "Why does sound travel slightly faster on a humid day than a dry day?",
          "a": "Water vapour (molar mass 18) is lighter than dry air (avg ~29), lowering air density ρ, so v = √(γP/ρ) increases!"
        },
        {
          "q": "If a slinky of length 4 m has mass 0.4 kg and spring constant k = 10 N/m, estimate longitudinal pulse speed.",
          "a": "v = L√(k/m) = 4 × √(10/0.4) = 4 × 5 = 20 m/s."
        }
      ]
    }
  },
  {
    "id": 44,
    "unit": 3,
    "unitName": "Moving Things, People and Ideas",
    "subject": "Physics",
    "book": "9p",
    "shortTitle": "Reflection of Sound",
    "title": "Study the Laws of Reflection of Sound",
    "aim": "To study the reflection of sound.",
    "simType": "sound_reflection",
    "simConfig": {
      "defaultAngles": [
        30,
        40,
        50,
        60
      ]
    },
    "theory": [
      "Sound waves reflect off hard smooth surfaces following the exact same two laws as light rays:",
      "1. The angle of reflection (∠r) equals the angle of incidence (∠i).",
      "2. The incident ray, the reflected ray, and the normal at the point of incidence all lie in the same plane."
    ],
    "formulas": [
      {
        "label": "Laws of Reflection",
        "expr": "∠i = ∠r    (in the same plane)"
      }
    ],
    "materials": [
      {
        "id": "pipes",
        "label": "Two identical plastic pipes (~1 m, dia ≤ 10 cm)",
        "kind": "apparatus"
      },
      {
        "id": "protractor",
        "label": "Large protractor & meter scale",
        "kind": "apparatus"
      },
      {
        "id": "clock",
        "label": "Low-amplitude sound source (table-clock)",
        "kind": "apparatus"
      },
      {
        "id": "wall",
        "label": "Smooth hard reflecting wall + chalk",
        "kind": "apparatus"
      }
    ],
    "setupChecklist": [
      {
        "id": "c1",
        "text": "Switch off fans & draw normal ON perpendicular to smooth wall",
        "requires": "wall"
      },
      {
        "id": "c2",
        "text": "Align incident pipe PQ at angle ∠i using large protractor",
        "requires": "pipes"
      },
      {
        "id": "c3",
        "text": "Place ticking table-clock near open end Q of pipe PQ",
        "requires": "clock"
      },
      {
        "id": "c4",
        "text": "Position receiver pipe RS opposite normal to sweep ∠r",
        "requires": "protractor"
      }
    ],
    "procedure": [
      "Set incident pipe PQ at ∠i = 30° (or 40°, 50°, 60°) relative to normal ON.",
      "Place the ticking table-clock at open end Q.",
      "Sweep receiver pipe RS slowly until the sound meter / tick loudness peaks maximally — record ∠r.",
      "Now toggle 'Lift end S Vertically' — notice sound intensity drops sharply, proving both rays & normal lie in the same plane!"
    ],
    "observations": {
      "numeric": [
        {
          "id": "i1",
          "label": "Trial 1: Angle of incidence ∠i",
          "unit": "°",
          "placeholder": "30",
          "sample": 30
        },
        {
          "id": "r1",
          "label": "Trial 1: Angle of reflection ∠r",
          "unit": "°",
          "placeholder": "30",
          "sample": 30
        },
        {
          "id": "i2",
          "label": "Trial 2: Angle of incidence ∠i",
          "unit": "°",
          "placeholder": "40",
          "sample": 40
        },
        {
          "id": "r2",
          "label": "Trial 2: Angle of reflection ∠r",
          "unit": "°",
          "placeholder": "40",
          "sample": 40
        },
        {
          "id": "i3",
          "label": "Trial 3: Angle of incidence ∠i",
          "unit": "°",
          "placeholder": "50",
          "sample": 50
        },
        {
          "id": "r3",
          "label": "Trial 3: Angle of reflection ∠r",
          "unit": "°",
          "placeholder": "50",
          "sample": 50
        },
        {
          "id": "i4",
          "label": "Trial 4: Angle of incidence ∠i",
          "unit": "°",
          "placeholder": "60",
          "sample": 60
        },
        {
          "id": "r4",
          "label": "Trial 4: Angle of reflection ∠r",
          "unit": "°",
          "placeholder": "60",
          "sample": 60
        }
      ],
      "calculations": [
        {
          "id": "d1",
          "label": "|∠i − ∠r| Trial 1",
          "unit": "°",
          "formula": "Math.abs(i1 - r1)"
        },
        {
          "id": "d2",
          "label": "|∠i − ∠r| Trial 2",
          "unit": "°",
          "formula": "Math.abs(i2 - r2)"
        }
      ],
      "qualitative": [
        {
          "id": "lift",
          "label": "Sound when end S of pipe RS is lifted vertically",
          "options": [
            "Weakens / diminishes completely",
            "Becomes much louder"
          ],
          "answer": "Weakens / diminishes completely"
        }
      ]
    },
    "results": [
      "1. Angle of reflection equals angle of incidence in all trials (∠i = ∠r, |∠i − ∠r| = {d1}°).",
      "2. Lifting end S out of the table plane sharply weakens/eliminates the sound, proving incident ray, reflected ray, and normal lie in the same plane."
    ],
    "precautions": [
      "Use a peaceful, quiet atmosphere (switch off fans).",
      "Use a smooth hard reflecting wall so minimal sound is absorbed.",
      "Use a low-amplitude sound source and close your free ear to avoid hearing direct sound.",
      "Use longer pipes with smaller diameter to make sound directional.",
      "Measure angles along the exact central axis of each pipe with a big protractor."
    ],
    "sourcesOfError": [],
    "teacherNotes": [
      "Chart paper or newspaper rolls can substitute for plastic pipes.",
      "Lining pipe interiors with rough paper/newspaper absorbs unwanted internal scattered rays.",
      "A mobile phone on silent vibration or faint buzz can replace a table-clock.",
      "A cardboard partition along normal ON helps block direct sound."
    ],
    "applications": [],
    "questions": [
      {
        "type": "short",
        "source": "intext",
        "q": "In-text: When end S of pipe RS is lifted vertically, do you still hear the clock clearly?",
        "a": "No — the sound weakens sharply or disappears completely, proving the reflected ray lies in the same plane as the incident ray and normal."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why prefer longer pipes with smaller diameter?",
        "a": "To keep the sound beam directional along the pipe axis and block unwanted wide-angle sound rays."
      },
      {
        "type": "short",
        "source": "end",
        "q": "How does reflection of sound differ from reflection of light?",
        "a": "Sound requires a material medium and much larger wavelengths (hence big wide pipes & smooth walls), whereas light travels in vacuum with tiny wavelengths (mirrors & thin ray boxes)."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Which reflecting surface is better: (a) smooth wooden board, or (b) thermocole sheet?",
        "a": "(a) Smooth wooden board — thermocole is porous and soft, so it absorbs most sound instead of reflecting it."
      },
      {
        "type": "short",
        "source": "end",
        "q": "If the whole setup is submerged in water, what changes occur?",
        "a": "Laws of reflection remain identical (∠i = ∠r, coplanar), though sound travels much faster (~4.3×) and attenuates less in water."
      },
      {
        "type": "short",
        "source": "end",
        "q": "Why use a low-amplitude sound source?",
        "a": "So sound does not travel directly through the air around the pipes to drown out the faint reflected sound."
      },
      {
        "type": "short",
        "source": "end",
        "q": "What alterations make the reflected sound clearer?",
        "a": "Insert rough paper/newspaper lining inside pipes to absorb off-axis echoes, place a cardboard baffle along normal ON, and use a smooth hard reflecting wall."
      }
    ],
    "examGuide": {
      "topics": [
        "Echo minimum distance (17.2 m)",
        "Reverberation vs echo",
        "Persistence of hearing (0.1 s)",
        "Acoustic absorption & SONAR"
      ],
      "extraFormulas": [
        {
          "label": "Echo Distance",
          "expr": "d = (v × t) / 2  →  (344 × 0.1)/2 = 17.2 m"
        },
        {
          "label": "SONAR Depth",
          "expr": "Depth = (v_water × t_echo) / 2"
        }
      ],
      "deepNotes": [
        "Human persistence of hearing is 0.1 s — so a distinct ECHO is heard only if the reflecting wall is at least 17.2 m away in air at 22 °C (total path 34.4 m). At 0 °C (v = 332 m/s), minimum distance is 16.6 m.",
        "Reverberation is multiple overlapping reflections persisting in a hall; solved using sound-absorbing curtains, perforated ceiling tiles, carpets, and upholstered seats.",
        "Applications of sound reflection: megaphone, stethoscope, curved concert-hall ceilings (whispering gallery), bats/dolphins echolocation, and ship SONAR."
      ],
      "traps": [
        "Don't forget to DIVIDE BY 2 in echo/SONAR numericals — sound goes TO the wall and comes BACK!"
      ],
      "viva": [
        {
          "q": "A ship emits a SONAR pulse and receives the echo after 2.4 s (v_water = 1500 m/s). Find sea depth.",
          "a": "d = (1500 × 2.4) / 2 = 1800 m."
        }
      ]
    }
  }
];
window.EXPERIMENTS = window.EXPERIMENTS_9;
