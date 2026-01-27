import os
import math

# Output directory
OUTPUT_DIR = "public/assets/furniture/OBJ"
os.makedirs(OUTPUT_DIR, exist_ok=True)

def write_obj(filename, vertices, faces, object_name="Object"):
    """
    Writes vertices and faces to an OBJ file.
    faces are list of lists of vertex INDICES (1-based).
    """
    path = os.path.join(OUTPUT_DIR, filename)
    with open(path, "w") as f:
        f.write(f"o {object_name}\n")
        for v in vertices:
            f.write(f"v {v[0]:.4f} {v[1]:.4f} {v[2]:.4f}\n")
        for face in faces:
            f.write("f " + " ".join(str(idx) for idx in face) + "\n")
    print(f"Generated {path}")

def generate_bus_shell():
    """
    Generates the main bus shell:
    - Left Wall (Z=0)
    - Right Wall (Z=8)
    - Rear Wall (X=35)
    - Front Nose (X=0 approx)
    - Wheel Well Cutouts
    """
    
    # Dimensions
    LENGTH = 35.0
    WIDTH = 8.0
    HEIGHT = 6.0
    
    # Wheel locations (blocked cells in X)
    # Front: 6-9 (approx center 7.5)
    # Rear: 28-31 (approx center 29.5)
    WHEEL_Y_TOP = 1.5  # Arches go up to 1.5ft
    
    vertices = []
    faces = []
    
    # Helper to add a quad
    def add_quad(v1, v2, v3, v4):
        # v1-v4 are (x,y,z) tuples
        base_idx = len(vertices) + 1
        vertices.extend([v1, v2, v3, v4])
        faces.append([base_idx, base_idx+1, base_idx+2, base_idx+3])

    # --- SIDE WALLS ---
    # We will build them out of chunks to leave holes for wheel wells.
    # X ranges:
    # Seg A: 0 to 6 (Front to Front Wheel)
    # Seg B: 9 to 28 (Front Wheel to Rear Wheel)
    # Seg C: 31 to 35 (Rear Wheel to Rear)
    # Plus Top strips over the wheels
    
    # Z positions for walls
    Z_LEFT = 0.0
    Z_RIGHT = WIDTH
    
    for z in [Z_LEFT, Z_RIGHT]:
        # Segment A (0 to 6) - Full height
        add_quad((0, 0, z), (6, 0, z), (6, HEIGHT, z), (0, HEIGHT, z))
        
        # Segment B (9 to 28) - Full height
        add_quad((9, 0, z), (28, 0, z), (28, HEIGHT, z), (9, HEIGHT, z))
        
        # Segment C (31 to 35) - Full height
        add_quad((31, 0, z), (35, 0, z), (35, HEIGHT, z), (31, HEIGHT, z))
        
        # Wheel Well Arches (Simple rectangular bridge for now, or multiple strips)
        # Front Wheel Top Strip (6 to 9, Y=1.5 to 6)
        add_quad((6, WHEEL_Y_TOP, z), (9, WHEEL_Y_TOP, z), (9, HEIGHT, z), (6, HEIGHT, z))
        
        # Rear Wheel Top Strip (28 to 31, Y=1.5 to 6)
        add_quad((28, WHEEL_Y_TOP, z), (31, WHEEL_Y_TOP, z), (31, HEIGHT, z), (28, HEIGHT, z))

    # --- REAR WALL ---
    # X=35, Z=0 to 8, Full height
    add_quad((LENGTH, 0, Z_LEFT), (LENGTH, 0, Z_RIGHT), (LENGTH, HEIGHT, Z_RIGHT), (LENGTH, HEIGHT, Z_LEFT))

    # --- FRONT NOSE ---
    # X=0, simple slanted or slightly rounded front.
    # Let's make it a simple 3-segment bevel for "low-fi" look.
    # Center flat part, and two angled parts connecting to sides.
    # Or just a flat plane at X=0 to keep it simple as per "low-fi MVP".
    # PRD says "Rounded/tapered shape... Includes windshield cutout outline (unfilled)"
    # Let's just do a flat plane with a "hole" for windshield for now to keep it simpler.
    # Windshield approx Y=3 to Y=5, Z=1 to Z=7
    
    # Bottom Panel (Y=0 to 3)
    add_quad((0, 0, Z_RIGHT), (0, 0, Z_LEFT), (0, 3, Z_LEFT), (0, 3, Z_RIGHT)) # Front faces -X so order: Right Bottom -> Left Bottom -> Left mid -> Right mid
    
    # Top Panel (Y=5 to 6)
    add_quad((0, 5, Z_RIGHT), (0, 5, Z_LEFT), (0, HEIGHT, Z_LEFT), (0, HEIGHT, Z_RIGHT))
    
    # Left Pillar (Z=0 to 1)
    add_quad((0, 3, 1), (0, 3, 0), (0, 5, 0), (0, 5, 1))
    
    # Right Pillar (Z=7 to 8)
    add_quad((0, 3, 8), (0, 3, 7), (0, 5, 7), (0, 5, 8))
    
    # --- DRIVER BULKHEAD ---
    # Partial wall at X=4, full width? PRD: "Driver bulkhead... at X=4... marking where driver area ends"
    # Usually behind driver seat.
    # Let's make it translucent, maybe partial width or full width. PRD says: "height 6ft, width 8ft".
    # Just a plane.
    # add_quad((4, 0, Z_LEFT), (4, 0, Z_RIGHT), (4, HEIGHT, Z_RIGHT), (4, HEIGHT, Z_LEFT))
    # Wait, usually the bulkhead is behind the driver, so maybe only partial? PRD says "width 8ft", so full width.
    add_quad((4, 0, Z_LEFT), (4, 0, Z_RIGHT), (4, HEIGHT, Z_RIGHT), (4, HEIGHT, Z_LEFT))

    write_obj("BusShell.obj", vertices, faces, "BusShell")

def generate_bus_windows():
    """
    Generates just the window outlines (panes) to be rendered with different opacity/material.
    Rectangular cutouts along side walls.
    """
    
    # Config
    START_X = 4.0
    END_X = 34.0
    Y_BOTTOM = 2.5
    Y_TOP = 4.5
    SPACING = 3.0 # Approx every 3ft
    WINDOW_WIDTH = 2.5
    
    vertices = []
    faces = []
    
    def add_quad(v1, v2, v3, v4):
        base_idx = len(vertices) + 1
        vertices.extend([v1, v2, v3, v4])
        faces.append([base_idx, base_idx+1, base_idx+2, base_idx+3])
        
    # Generate windows along X
    current_x = START_X
    while current_x + WINDOW_WIDTH < END_X:
        # Left Wall Window
        add_quad((current_x, Y_BOTTOM, 0.05), (current_x + WINDOW_WIDTH, Y_BOTTOM, 0.05),
                 (current_x + WINDOW_WIDTH, Y_TOP, 0.05), (current_x, Y_TOP, 0.05)) # Slightly offset Z for Z-fighting overlap if strictly on plane, but here we want them "on" the wall. 
                 # Actually, usually they should be ON the plane. 
                 # If we use different material, it's fine.
                 # Let's put them exactly on Z=0 and Z=8 but we depend on the renderer to handle overlap or bias.
                 # Actually, for "outlines", maybe slightly inset or outset? 
                 # Let's do exact commands.
        
        # Left Wall (Z=0)
        # add_quad((current_x, Y_BOTTOM, 0), (current_x + WINDOW_WIDTH, Y_BOTTOM, 0), (current_x + WINDOW_WIDTH, Y_TOP, 0), (current_x, Y_TOP, 0))
        # Note: To avoid Z fighting with the shell wall, maybe we should CUT holes in the shell and put these in? 
        # But the PRD says "Not actual holes... just painted/outlined rectangles". 
        # If I make a separate object, I can render it slightly offset or with different depth func.
        # Let's offset by epsilon.
        EPS = 0.02
        add_quad((current_x, Y_BOTTOM, -EPS), (current_x + WINDOW_WIDTH, Y_BOTTOM, -EPS), 
                 (current_x + WINDOW_WIDTH, Y_TOP, -EPS), (current_x, Y_TOP, -EPS))

        # Right Wall (Z=8)
        add_quad((current_x, Y_BOTTOM, 8.0+EPS), (current_x + WINDOW_WIDTH, Y_BOTTOM, 8.0+EPS), 
                 (current_x + WINDOW_WIDTH, Y_TOP, 8.0+EPS), (current_x, Y_TOP, 8.0+EPS))

        current_x += SPACING

    write_obj("BusWindows.obj", vertices, faces, "BusWindows")

if __name__ == "__main__":
    print("Generating Bus Assets...")
    generate_bus_shell()
    generate_bus_windows()
    print("Done.")
