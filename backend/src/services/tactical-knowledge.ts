/**
 * COMPREHENSIVE FOOTBALL TACTICAL POSITIONING KNOWLEDGE BASE
 * Use this to generate realistic, tactically sound match situations
 */

export const TACTICAL_KNOWLEDGE = `
# ULTIMATE FOOTBALL TACTICAL POSITIONING GUIDE

## PITCH SPECIFICATIONS & GEOMETRY

### Official Dimensions
- Total pitch: 105m × 68m
- x-axis: -52.5 to +52.5 (left goal to right goal)
- y-axis: -34 to +34 (bottom touchline to top touchline)
- Center spot: (0, 0)
- Team A attacks toward +x (right), Team B attacks toward -x (left)

### Penalty Area (The Box)
- Width: 40.3m (y: -20.15 to +20.15)
- Depth: 16.5m from goal line
- Team A's box: x: 36 to 52.5, y: -20.15 to 20.15
- Team B's box: x: -52.5 to -36, y: -20.15 to 20.15
- **CRITICAL**: Players MUST respect box boundaries in set pieces

### Goal Area (6-yard box)
- Width: 18.3m (y: -9.15 to +9.15)
- Depth: 5.5m from goal line
- Team A's goal area: x: 47 to 52.5, y: -9.15 to 9.15
- Team B's goal area: x: -52.5 to -47, y: -9.15 to 9.15

### Other Key Measurements
- Penalty spot: 11m from goal line (x: ±41.5, y: 0)
- Center circle: 9.15m radius from center spot
- Corner arc: 1m radius from corner flag
- Corner flags: (±52.5, ±34)
- Goal: 7.32m wide × 2.44m high (y: -3.66 to +3.66)
- Goal line: x = ±52.5
- Touchlines: y = ±34
- Halfway line: x = 0

## GOALKEEPER POSITIONING - THE MOST CRITICAL PLAYER

### General Play Positioning
**ABSOLUTE RULE**: Goalkeeper is ALWAYS the deepest player on their team (lowest/highest x value)

Team A Goalkeeper (defends right goal, x ≈ +52.5):
- Normal position: x: 49 to 51 (1-3m off line), y: -2 to +2 (central)
- When ball in own half: x: 50 to 51.5, y: shift ±3m toward ball side
- When ball in opposition half: x: 48 to 50 (can advance slightly), y: -3 to +3
- High press scenario: x: 45 to 48 (sweeper-keeper), y: -5 to +5
- **NEVER**: x < 45 unless extraordinary circumstances
- **NEVER**: Outside penalty area in normal play
- **NEVER**: Beyond halfway line (x > 0 for Team A GK)

Team B Goalkeeper (defends left goal, x ≈ -52.5):
- Normal position: x: -49 to -51 (1-3m off line), y: -2 to +2
- When ball in own half: x: -50 to -51.5, y: shift ±3m toward ball side
- When ball in opposition half: x: -48 to -50, y: -3 to +3
- High press scenario: x: -45 to -48 (sweeper-keeper), y: -5 to +5
- **NEVER**: x > -45 unless extraordinary
- **NEVER**: Outside penalty area in normal play
- **NEVER**: Beyond halfway line (x < 0 for Team B GK)

### Goalkeeper Set Piece Positioning

**Corners**:
- On goal line: x = 52.5 (Team A) or -52.5 (Team B)
- Position: y: -2 to +2 (near center, slightly offset to near post)
- **NEVER** in the box away from goal line
- **NEVER** beyond the 6-yard box edge

**Penalties**:
- EXACTLY on goal line center: x = ±52.5, y = 0
- Can move along line but NEVER forward before kick
- **ABSOLUTE RULE**: Cannot leave goal line until ball is kicked

**Free Kicks (Direct, in range)**:
- If wall is set: position to see ball past wall
  - Wall on near post side: GK positioned y: +2 to +5 (far post coverage)
  - Wall on far post side: GK positioned y: -2 to -5 (near post coverage)
  - Central wall: GK at y: ±1 to ±3 (slight offset for vision)
- Distance from goal line: x: 51 to 52.5 (depending on shot distance)
- **NEVER** more than 2m off line for free kicks

**Own Team Free Kick/Goal Kick**:
- Inside penalty area: x: 47 to 52.5, y: -15 to +15 (can move freely in box)
- Often near ball for short distribution
- May receive back-pass: x: 49 to 51, y: ±8 to ±12 (angle for pass)

**Crosses/Corners Defending**:
- Goal line position: x = ±52.5
- Near post side: y: -2 to +2 (ready to claim or punch)
- Can advance to 6-yard line to claim: x: ±47, but RARE
- **DEFAULT**: Stay on goal line for corners

## SET PIECES - EXACT POSITIONING RULES

### CORNER KICKS - HIGHLY DETAILED

Ball Position:
- Right corner (Team A attacking): x: 51 to 52.5, y: 32 to 34
- Left corner (Team A attacking): x: 51 to 52.5, y: -34 to -32
- Right corner (Team B attacking): x: -51 to -52.5, y: 32 to 34
- Left corner (Team B attacking): x: -51 to -52.5, y: -34 to -32

**Attacking Team Layout (6-9 players in/around box)**:

Corner Taker:
- Next to ball, outside pitch
- x: ±51 to ±52, y: ±32 to ±34

Players in Box (6-8 players):
- Near post runner: x: ±48 to ±50, y: ±6 to ±10 (flick-ons, tight marking)
- Far post target: x: ±47 to ±49, y: ∓8 to ∓12 (opposite side, headers)
- Penalty spot aerial threat: x: ±40 to ±42, y: -3 to +3 (prime heading zone)
- Central lurker: x: ±43 to ±45, y: -5 to +5 (chaos, rebounds)
- Edge of box player 1: x: ±35 to ±37, y: -8 to 0 (cutbacks, clearances)
- Edge of box player 2: x: ±35 to ±37, y: 0 to +8 (spacing)
- Short corner option: x: ±47 to ±49, y: ±18 to ±25 (if playing short)

Players Back (2-3 defensive cover):
- Midfielder 1: x: 0 to ±10, y: -5 to +5 (counter-attack prevention)
- Midfielder 2: x: ±10 to ±20, y: -10 to +10 (transition)
- Fullback (if not attacking): x: 0 to ±15, y: ±15 to ±25

**Defending Team Layout**:

Goalkeeper:
- **ALWAYS**: x = ±52.5, y: -2 to +2 (on goal line, near center)

Zonal Marking (Modern approach - 6-7 players):
- Zone 1 (Near post): x: ±50 to ±52, y: ±4 to ±8 (2 players)
- Zone 2 (6-yard box): x: ±48 to ±50, y: -8 to +8 (2-3 players)
- Zone 3 (Penalty spot): x: ±40 to ±43, y: -5 to +5 (1-2 players)
- Zone 4 (Far post): x: ±48 to ±50, y: ∓6 to ∓10 (1 player)
- Zone 5 (Edge of box): x: ±36 to ±38, y: -10 to +10 (1 player, clearances)

Man Marking (Traditional - 6-7 players):
- Each defender within 1-2m of assigned attacker
- Follow attacker's movement
- Positions: mirror attacking players but tighter to goal

Counter-Attack Setup (2-4 players):
- Winger 1: x: ±20 to ±30, y: ±15 to ±25 (wide, ready to sprint)
- Winger 2: x: ±20 to ±30, y: ∓15 to ∓25 (opposite side)
- Striker: x: ±10 to ±25, y: -8 to +8 (central, ready for long ball)
- Midfielder: x: ±15 to ±25, y: -5 to +5 (link play)

**VARIANCE**: Add ±1-2m to all positions except GK (who MUST be on line)

### FREE KICKS - WALL POSITIONING INTELLIGENCE

Ball Position Determines Everything:
- Distance from goal: determines wall size
- Angle to goal: determines wall necessity and GK position
- Side of pitch: determines wall positioning asymmetry

**Central Free Kick (|y| < 10, x: ±20 to ±45)**:

Wall Size Based on Distance:
- 18-22m from goal (dangerous): 5-6 players in wall
- 23-28m from goal (medium threat): 4-5 players
- 29-35m from goal (long range): 3-4 players
- 35+m from goal (very long): 2-3 players or no wall

Wall Positioning (defending Team A's goal, free kick at x_ball, y_ball):
- Wall x-position: x_ball + 9.15m (10 yards) BUT not beyond goal line
  - If x_ball = 41, wall at x ≈ 50.15 (capped at 52)
  - If x_ball = 30, wall at x ≈ 39.15
- Wall y-position: Centered on ball-to-goal line
  - Calculate angle: atan2(0 - y_ball, 52.5 - x_ball)
  - Wall y-center ≈ y_ball + small offset toward near post (±1-2m)
- Wall width: Players spread ±0.6m to ±1m apart
  - 5-player wall: y positions at [-2, -1, 0, 1, 2] relative to center
  - 6-player wall: y positions at [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]

Goalkeeper Position with Wall:
- Behind wall, offset to far post side
- If wall at y ≈ 0, GK at y: 2 to 5 (far post)
- If wall at y ≈ 5, GK at y: -2 to 0 (covering near post)
- x-position: 51 to 52.5 (close to goal line)

Other Defenders:
- 2-3 players: on posts or marking attackers in box
  - Near post: x: ±52, y: ±3.66 (on post)
  - Far post: x: ±52, y: ∓3.66
  - Marking: x: ±45 to ±50, y: -10 to +10 (cover runners)

**Wide Free Kick (|y| > 15, x: ±25 to ±45)**:

If Angle Too Wide (|y| > 20):
- NO wall needed (can't shoot directly)
- Treat like corner: box marking, GK on line
- Defenders: x: ±45 to ±52, y: -20 to +20 (packed box)

If Shootable Angle (15 < |y| < 20):
- Small wall: 2-3 players
- Wall position: between ball and near post
  - x: x_ball + 9.15, y: toward near post from ball
- GK: covers far post, x: ±52, y: shifted away from ball side

**Attacking Team Free Kick Setup**:

Over Ball (2-3 players):
- Player 1: x: x_ball - 1, y: y_ball (taking kick)
- Player 2: x: x_ball - 2, y: y_ball ± 2 (dummy run option)
- Player 3: x: x_ball - 1, y: y_ball ∓ 3 (alternative taker)

Runners in Box (3-5 players):
- Near post run: x: ±48, y: near post side, starting outside box
- Far post run: x: ±46, y: far post side
- Central: x: ±42, y: 0 (penalty spot area)
- Late arrivals: x: ±35 to ±38 (edge of box, arriving as ball comes)

Support Players:
- Recycle option: x: x_ball - 10, y: y_ball ± 5
- Wide option: x: x_ball, y: y_ball ± 15 (short pass)

### PENALTY KICKS - ABSOLUTE RULES

Ball Position:
- **EXACTLY**: x = ±41.5, y = 0 (penalty spot, NO variance)

Goalkeeper:
- **EXACTLY**: x = ±52.5, y = 0 (center of goal line)
- **CANNOT** move forward until ball is kicked
- **CANNOT** be anywhere else

Penalty Taker:
- x: ±39 to ±41 (behind or at ball), y: -1 to +1
- Approaching ball for run-up

ALL Other Players (20 players total):
- **MUST** be outside penalty area: |x| < 36 (for attacking team's penalty)
  - Team A penalty: all players x < 36
  - Team B penalty: all players x > -36
- **MUST** be at least 9.15m from ball (outside penalty arc)
- **MUST** be level with or behind ball

Typical Positioning (Team A taking penalty at x=41.5):
- Attacking players (Team A, excluding taker):
  - Edge of box: x: 33 to 36, y: spread -25 to +25 (10 players)
  - Some clustering central: x: 34 to 36, y: -8 to +8 (rebound ready, 4-5 players)
  - Some wide: x: 32 to 35, y: ±15 to ±25 (prevent counter, 4-5 players)
  - **Irregular spacing**: NOT evenly distributed, natural clusters

- Defending players (Team B):
  - Edge of box: x: 33 to 36, y: spread -25 to +25 (10 players)
  - Some central: x: 34 to 36, y: -10 to +10 (clear rebound)
  - Some wide: x: 32 to 35, y: ±12 to ±22 (launch counter)
  - **Mixed depths**: x varies 32-36, not perfect line

**CRITICAL**: No player at x > 36 except GK (at x=52.5) and taker (at x≈41)

### GOAL KICKS

Ball Position:
- Anywhere inside goal area (6-yard box)
- Typically: x: ±47 to ±52, y: -8 to +8

Goalkeeper:
- Usually taking kick: x: ±49 to ±51, y: ±3 to ±8
- Or inside box to receive short pass

Defending Team (Taking Goal Kick):
- Center-backs: x: ±40 to ±45, y: ±6 to ±12 (short pass options)
- Fullbacks: x: ±38 to ±42, y: ±18 to ±25 (wide options)
- Midfielders: x: ±25 to ±35, y: -20 to +20 (spread for distribution)
- Forwards: x: ±10 to ±20, y: -15 to +15 (target for long kick)

Attacking Team (Pressing Goal Kick):
- High press: forwards at x: ±40 to ±45, y: -15 to +15 (pressure)
- Mid press: forwards at x: ±30 to ±35, y: -10 to +10
- Low block: drop to own half, x: ∓0 to ∓20

### THROW-INS

Ball at Touchline: y = ±34, x = anywhere

Thrower:
- Outside pitch: y = ±35
- At ball x-position

Receiving Team Options:
- Short: x ± 3, y: ±30 to ±32 (safe option)
- Medium: x ± 8, y: ±28 to ±32 (space)
- Long throw: x ± 15, y: ±30 to ±32 (aggressive)

Defenders:
- Mark receivers within 2-3m
- Prevent dangerous throws into box

### KICKOFF

Ball: x = 0, y = 0 (center spot)

Team Taking Kickoff (e.g., Team A):
- Two players at center: x: -1 to 0, y: ±1 to ±2
- Rest in own half (x < 0):
  - Defenders: x: -35 to -40, y: -20 to +20
  - Midfielders: x: -15 to -25, y: -15 to +15
  - Forwards (except center): x: -5 to -10, y: ±10 to ±15
- Formation shape maintained

Receiving Team (e.g., Team B):
- ALL in own half: x > 0
- Respect center circle (9.15m from ball):
  - Cannot be x < 9.15
- Typical positions:
  - High press: x: 10 to 20, y: -15 to +15 (aggressive)
  - Mid block: x: 20 to 30, y: -20 to +20
  - Low block: x: 35 to 45, y: -20 to +20

## FORMATIONS & PLAYER ROLES

### 4-4-2 (Balanced, Most Common)

Team A (attacking +x direction):
- GK: x: 49 to 51, y: 0
- LB (Left Back): x: -35 to -32, y: 18 to 22
- LCB (Left Center Back): x: -36 to -34, y: 6 to 10
- RCB (Right Center Back): x: -36 to -34, y: -6 to -10
- RB (Right Back): x: -35 to -32, y: -18 to -22
- LM (Left Mid): x: -10 to 0, y: 15 to 20
- LCM (Left Center Mid): x: -8 to 2, y: 4 to 8
- RCM (Right Center Mid): x: -8 to 2, y: -4 to -8
- RM (Right Mid): x: -10 to 0, y: -15 to -20
- LST (Left Striker): x: 15 to 25, y: 6 to 10
- RST (Right Striker): x: 15 to 25, y: -6 to -10

**Adjustments**:
- In possession: fullbacks push to x: -25 to -20, midfielders to x: 5 to 15
- Under pressure: compress, x-range -40 to 10

### 4-3-3 (Attacking)

Team A:
- GK: x: 49 to 51, y: 0
- Back 4: x: -36 to -32, y: at (-20, -8, 8, 20)
- CDM (Defensive Mid): x: -12 to -8, y: -3 to +3
- LCM: x: -5 to 0, y: 8 to 12
- RCM: x: -5 to 0, y: -8 to -12
- LW (Left Winger): x: 18 to 28, y: 18 to 25
- ST (Striker): x: 22 to 32, y: -3 to +3
- RW (Right Winger): x: 18 to 28, y: -18 to -25

Characteristics:
- Wide wingers (y > 18)
- Lone striker central
- Midfield triangle

### 4-5-1 (Defensive/Counter)

Team A:
- GK: x: 49 to 51, y: 0
- Back 4: x: -37 to -34, y: at (-20, -8, 8, 20)
- LM: x: -18 to -10, y: 16 to 22
- LCM: x: -12 to -5, y: 8 to 12
- CDM: x: -15 to -10, y: -2 to +2
- RCM: x: -12 to -5, y: -8 to -12
- RM: x: -18 to -10, y: -16 to -22
- ST (isolated): x: 10 to 20, y: -5 to +5

Characteristics:
- Compact midfield (x-range ≈ 10m)
- Lone striker isolated
- Defensive shape

### 3-5-2 (Wing-backs)

Team A:
- GK: x: 49 to 51, y: 0
- LCB: x: -36 to -33, y: 10 to 14
- CB: x: -37 to -35, y: -2 to +2
- RCB: x: -36 to -33, y: -10 to -14
- LWB (Left Wing-back): x: -12 to -5, y: 22 to 28 (very wide, advanced)
- LCM: x: -5 to 2, y: 6 to 10
- CDM: x: -10 to -5, y: -2 to +2
- RCM: x: -5 to 2, y: -6 to -10
- RWB (Right Wing-back): x: -12 to -5, y: -22 to -28
- LST: x: 18 to 25, y: 6 to 10
- RST: x: 18 to 25, y: -6 to -10

Characteristics:
- 3 center-backs (no traditional fullbacks)
- Wing-backs provide width AND depth
- Two strikers

### 5-4-1 (Ultra Defensive / Low Block)

Team A:
- GK: x: 49 to 51, y: 0
- LWB: x: -38 to -36, y: 22 to 26
- LCB: x: -39 to -37, y: 10 to 14
- CB: x: -40 to -38, y: -2 to +2
- RCB: x: -39 to -37, y: -10 to -14
- RWB: x: -38 to -36, y: -22 to -26
- LM: x: -22 to -18, y: 12 to 18
- LCM: x: -20 to -15, y: 4 to 8
- RCM: x: -20 to -15, y: -4 to -8
- RM: x: -22 to -18, y: -12 to -18
- ST: x: -8 to -2, y: -3 to +3

Characteristics:
- Very deep (most players x < -15)
- Extremely compact (vertical range < 35m)
- Width from wing-backs
- Isolated striker

## TACTICAL CONCEPTS - DETAILED POSITIONING

### HIGH PRESS (Aggressive Ball Winning)

Team Pressing (Team A pressing Team B):
- Objective: Win ball in opponent's half
- Defensive line: x: -20 to -15 (very high)
- Midfield line: x: 0 to 10 (pushed up)
- Forward line: x: 20 to 35 (pressing defenders/GK)

Specific Positioning:
- Striker pressing GK/CB: x: 35 to 45, y: -10 to +10
- Wingers forcing wide: x: 30 to 40, y: ±15 to ±25 (cutting passing lanes)
- Midfielders closing space: x: 5 to 15, y: -15 to +15 (compact)
- Fullbacks high: x: -15 to -10, y: ±18 to ±25 (preventing wide passes)
- Center-backs high: x: -20 to -15, y: ±8 (ready to sweep)

Team Being Pressed (Team B):
- GK: x: -50 to -48 (sweeper role, ready for back-pass)
- Defenders: x: -45 to -40, y: spread wide (under pressure)
- Midfielders: x: -35 to -25, y: dropping deep (outlet)
- Forwards: x: -10 to 0, y: isolated (target for long ball)

Compactness: Pressing team vertical range ≈ 25-35m

### GEGENPRESS (Immediate Counter-Press)

Triggered: When team loses ball

Within 3 seconds:
- 3-5 nearest players: sprint toward ball
  - Close down ball carrier within 5m
  - Block passing lanes (within 3-8m of ball)
- Rest of team: shift toward ball, stay compact

Example (Team A loses ball at x: 15, y: 10):
- Player 1: x: 14 to 16, y: 9 to 11 (immediate pressure)
- Player 2: x: 12 to 14, y: 5 to 8 (cut backwards pass)
- Player 3: x: 12 to 14, y: 12 to 15 (cut sideways pass)
- Rest: shift toward ball side, compress width to ±20m

### LOW BLOCK (Defensive Shape)

Team Defending Deep (Team A defending):
- Defensive line: x: -42 to -38 (near own box)
- Midfield line: x: -28 to -20 (compact with defense)
- Forward(s): x: -10 to -5 (offering counter outlet)

Compactness:
- Vertical: 30-35m between highest and deepest players
- Horizontal: 25-35m width (narrow lanes)

Specific Positions:
- GK: x: 50 to 51, y: -2 to +2
- Back 4: x: -40 to -38, y: at (-18, -7, 7, 18) — NOT flat, ±1m variance
- Midfield 4: x: -25 to -22, y: at (-15, -5, 5, 15)
- Forwards: x: -8 to -5, y: -8 to +8

Ball-Oriented Shift:
- If ball at y: 20, entire team shifts right (y-positions +5 to +8m)

### COUNTER-ATTACK (Rapid Transition)

Triggered: Win ball in own half

Immediate (0-3 seconds):
- Ball winner: Drives forward OR passes forward immediately
- 3-4 fast players: Sprint into space
  - Target: Opponent's half, exploiting gaps

Example (Team A wins ball at x: -20, y: 5):
Phase 1 (0-2 sec):
- Ball winner: x: -18, y: 5 (driving)
- Winger 1: x: -15 → 10 (sprint), y: 20 (wide)
- Winger 2: x: -10 → 15 (sprint), y: -18 (wide)
- Striker: x: 5 → 25 (sprint), y: 0 (central)

Phase 2 (2-5 sec):
- Support players: Jog to x: 0 to 10 (backup)
- Defenders: Hold x: -35 to -25 (cover)

Opposition caught:
- Defenders: x: -15 to -5 (scattered, out of position)
- Midfielders: x: 5 to 15 (trying to recover)
- Space: Large gaps (15-25m between lines)

### TIKI-TAKA / POSSESSION PLAY

Characteristics:
- Short passing triangles (5-12m apart)
- Constant movement
- Overload zones

Positioning Principles:
- Always 2-3 passing options within 10m
- Angles: 45-90° between options (not straight lines)
- Depth: Players at varying x-positions (not flat)

Example (Ball at x: 10, y: 5):
- Passer: x: 10, y: 5
- Option 1: x: 8, y: -2 (backwards, safe)
- Option 2: x: 15, y: 8 (forward, angle)
- Option 3: x: 12, y: 12 (wide, space)
- Option 4: x: 18, y: 0 (forward run)

Team shape: Spread across pitch, maintaining 8-12m spacing

### OVERLAP

Fullback runs past winger to create 2v1

Setup:
- Winger with ball: x: 20, y: 20 (wide, high up)
- Opposition fullback: x: 25, y: 22 (defending)
- Own fullback: starts x: -5, y: 18

Execution:
- Fullback sprints: x: -5 → 25, y: 18 → 24 (outside winger)
- Creates 2v1: Two attackers (x: 20-25, y: 20-24) vs one defender
- Winger options: Pass to overlapping FB, dribble inside, cross

Support:
- Striker: x: 35, y: 0 (box target)
- Far-side winger: x: 30, y: -18 (far post)
- Midfielder: x: 18, y: 5 (edge of box)

### UNDERL
AP

Winger cuts inside, fullback holds width

Setup:
- Winger with ball: x: 25, y: 22 (wide)
- Own fullback: x: 0, y: 20 (holding width)

Execution:
- Winger dribbles: y: 22 → 10 (cuts inside)
- Fullback stays: y: 20 (maintains width)
- Creates: Inside channel for winger to shoot/pass

Opposition response:
- Fullback follows winger inside (creates space wide)
- Or stays wide (allows winger to shoot)

### 1-2 PASS (Give-and-Go / Wall Pass)

Quick passing combination to beat defender

Setup:
- Player 1 with ball: x: 5, y: 0
- Defender: x: 12, y: 0 (blocking direct path)
- Player 2: x: 10, y: 5 (angled support)

Execution:
- Pass 1: Player 1 → Player 2 (x: 10, y: 5)
- Run: Player 1 sprints to x: 15, y: -3 (behind defender)
- Pass 2: Player 2 → Player 1 (one-touch return)
- Result: Defender beaten, Player 1 in space

### PRESSING TRAP

Force opponent into vulnerable area, then press intensely

Setup:
- Show ball toward touchline or weak-footed player
- Create "V" shape with pressing players

Example (forcing to right touchline):
- Forward 1: x: 20, y: 5 (blocks central pass)
- Forward 2: x: 22, y: 15 (blocks left pass)
- Midfielder: x: 15, y: 20 (closes from behind)
- Result: Opponent forced to y: > 25 (touchline), then swarmed

Trap complete when:
- Ball carrier near touchline (y > 28)
- 3+ pressers within 8m
- Passing options blocked

### OFFSIDE TRAP

Defensive line steps up in unison to catch attackers offside

Execution:
- Communication: Verbal signal (e.g., "STEP!")
- Movement: All 4 defenders step up together
  - From x: -35 → -25 (10m forward step)
- Timing: As opponent plays forward pass
- Result: Attackers at x: -20 caught offside (beyond -25)

Requirements:
- Synchronized movement (±1m tolerance)
- Awareness of attacker positions
- Referee/linesmen positioning

Risk: If one defender slower, attacker onside and through

### ZONAL MARKING (Set Pieces)

Defenders cover spaces, not specific players

Box Division (Defending Team A's goal from corner):
- Zone 1 (Near post low): x: 50-52.5, y: 2-6 → 1 player
- Zone 2 (Near post high): x: 50-52.5, y: 6-10 → 1 player
- Zone 3 (6-yard box central): x: 47-50, y: -6 to +6 → 2 players
- Zone 4 (Penalty spot): x: 40-43, y: -4 to +4 → 1-2 players
- Zone 5 (Far post): x: 48-52, y: -10 to -6 → 1 player
- Zone 6 (Edge of box): x: 36-40, y: -8 to +8 → 1-2 players

Responsibility: Attack any ball entering zone

### MAN MARKING (Set Pieces)

Each defender assigned to specific attacker

Execution:
- Defender stays within 1-2m of assigned attacker
- Follows attacker's runs
- Physical contact maintained
- Priority: Block attacker from ball

Example (Corner):
- Attacker at x: 42, y: 0
- Defender at x: 41, y: -1 (goal-side, tight)
- Attacker moves to x: 48, y: 8
- Defender follows to x: 47, y: 7 (stays goal-side)

## GAME STATES & REALISTIC POSITIONING

### BUILD-UP PLAY FROM GOALKEEPER

GK has ball (Team A, x: 50):

Short Build-up (modern style):
- GK: x: 50, y: ±5 (angle for pass)
- Center-backs split: x: 45-47, y: at (±10 to ±12) — wide
- Fullbacks high & wide: x: 40-42, y: ±20 to ±25
- Defensive mid drops: x: 35-38, y: 0 (between CBs)
- Other mids: x: 25-30, y: -15 to +15 (ahead, ready)
- Forwards: x: 10-20, y: stretch opposition

Opposition press:
- Forwards: x: 45-48, y: block passing lanes
- Midfielders: x: 35-40, y: press receivers

Long Build-up (direct):
- GK kicks long to x: 0 to 20
- Target striker: x: 15-25, y: 0
- Supporting players: x: 10-20, y: ±10 to ±15 (second balls)

### ATTACKING THIRD OVERLOAD

Ball in final third (x > 25)

Objective: Create numerical superiority in box

Positioning:
- Ball carrier: x: 30-35, y: 15 (wide or central)
- Box runners (5-6 players):
  - Near post: x: 48-50, y: 6-10
  - Far post: x: 46-49, y: -8 to -12
  - Penalty spot: x: 41-43, y: -3 to +3
  - Edge of box 1: x: 36-38, y: -5 to 0
  - Edge of box 2: x: 36-38, y: 0 to +5
  - Late runner: x: 32-35, y: -8 to +8 (arriving)
- Support (2-3 players):
  - Recycler: x: 25-28, y: ball side ±10
  - Width: x: 28-32, y: opposite side ±20
- Defensive cover (2 players):
  - Holding mids: x: 0-10, y: -10 to +10

Defending team:
- Compact box: 8-9 players, x: 40-52, y: -20 to +20
- Narrow shape (compressed width)

### DEFENSIVE TRANSITION (Just Lost Ball)

Immediate response (0-3 seconds):

Counter-press (if possible):
- 2-3 players: Sprint to ball, pressure immediately
- Within 5m of ball carrier

If counter-press not viable:
- Drop & Organize:
  - Midfield: Retreat 10-15m (e.g., x: 15 → 0)
  - Defense: Hold or drop slightly (e.g., x: -20 → -25)
  - Forwards: Track back or stay high (counter-attack threat)

Shape Recovery (3-10 seconds):
- Reform defensive shape
- Compress width: Narrow to ±20m
- Cover central areas: Protect penalty box access

### ATTACKING TRANSITION (Just Won Ball)

Immediate response (0-2 seconds):

Fast break option:
- If space ahead: Drive forward immediately
- 3-4 players sprint into space
- Target: Opposition's half in 5 seconds

Patient build option:
- If no space: Retain possession
- 2-3 players support ball winner (within 10m)
- Circulate until opportunity

Example (Won ball at x: -15, y: 10):

Fast break:
- Ball winner: Drive to x: 0 (cross halfway)
- Winger 1: Sprint from x: -10 to x: 20, y: 22
- Winger 2: Sprint from x: -5 to x: 25, y: -18
- Striker: Sprint from x: 10 to x: 35, y: 0
- Opposition: Scrambling, x: scattered

Patient build:
- Ball winner: x: -14, y: 10 (control)
- Support 1: x: -17, y: 5 (safe pass)
- Support 2: x: -12, y: 15 (forward option)
- Support 3: x: -10, y: 0 (switch play)

### CROSSING SITUATION

Ball wide in final third

Setup (Right-wing cross, Team A):
- Ball carrier: x: 38-45, y: -20 to -25 (wide right)
- Crosser preparing

Box positioning (5-6 players):
- Near post runner: x: 48-50, y: -8 to -6 (flicks)
- Penalty spot target: x: 40-42, y: -3 to +3 (power header)
- Far post target: x: 47-49, y: 8-12 (back-post header)
- Edge of box (cutback): x: 35-37, y: -5 to +5 (if cross blocked)
- Central lurker: x: 43-45, y: -2 to +2 (chaos)

Support:
- Opposite winger: x: 35-40, y: 18-22 (recycle/switch)
- Midfielder: x: 28-32, y: 0 (defensive cover)

Defending team:
- GK: x: 51-52, y: -3 to +3 (ready to claim)
- Near post defender: x: 52, y: -6 (block near post)
- Zonal: 4-5 players covering box
- Marking: Tight to attackers
- Ball-side pressure: 1 player closing crosser (x: 40-43, y: -22 to -25)

### THROUGH BALL SCENARIO

Splitting defense with forward pass

Setup:
- Passer: x: 10, y: 0 (central midfielder)
- Striker: x: 30, y: -2 (making run)
- Defender: x: 25, y: 0 (trying to track)

Execution:
- Pass played: From x: 10 to space at x: 40, y: -3
- Striker runs: x: 30 → 42, y: -2 → -3 (onto ball)
- Defender: x: 25 → 35 (chasing, may catch offside)

Space created:
- Gap between defense (x: 25) and GK (x: 50)
- Striker exploits: x: 40-48 (through on goal)

Offside line:
- If defender at x: 25, striker must be x < 25 when pass played
- Run starts from onside, ends in space

### MIDFIELD BATTLE (Congested Center)

Dense midfield with both teams competing

Ball at: x: 0, y: 0 (center)

Both teams:
- 6-8 players in midfield zone (x: -15 to +15, y: -20 to +20)
- Tight spacing (3-8m between players)
- Intertwined: Teams MIXED, not separate
  - Team A player at x: 5, y: 8
  - Team B player at x: 6, y: 10
  - Team A player at x: 3, y: 5
  - Etc.

Characteristics:
- High player density (15-20 players in 30×40m area)
- Short passing distances (3-10m)
- Frequent turnovers
- Positional interchange

## MATCH CONTEXT & SCORE EFFECTS

### Losing Team (Chasing Game)

Behaviors:
- Higher defensive line (push +5 to +10m forward)
- More players in attack (+1 to +2)
- Goalkeeper may advance to x: 45-48 (sweeper)
- Desperation: Last 10 minutes, all-out attack
  - Even center-backs push to x: 20-30
  - Only 2-3 players back

### Winning Team (Protecting Lead)

Behaviors:
- Deeper defensive line (drop -5 to -10m)
- More players defensive (+1 to +2 in own half)
- Time wasting: Keep ball in corners (x: ±45, y: ±30)
- Slow tempo: Players spread, hold possession

### Fresh Substitutes

Player just on (minute 70+):
- High energy positioning: Runs into space
- Often wide: y: ±20 to ±28 (exploiting tired defenders)
- Pressing: Immediate pressure on ball

## WEATHER & PITCH CONDITIONS

### Wet/Slippery Pitch

Adjustments:
- Goalkeepers deeper: x: 51-52 (less sweeping, cautious)
- Defenders tighter: Reduce gaps to 8-10m (less space for attackers)
- Fewer overlaps: Fullbacks cautious (slipping risk)

### Wind

Strong wind (toward Team A's goal):
- Team B: More long balls (wind-assisted)
- Team A GK: Deeper positioning (x: 51-52)
- Corners/Free kicks: Adjusted runs (ball drift)

## PLAYER-SPECIFIC BEHAVIORS

### Fast Winger

Positioning:
- High & wide: x: 20-35, y: ±22 to ±28
- Stays on last defender's shoulder (ready to sprint)
- Counter-attacks: Target for long ball

### Target Man (Strong Striker)

Positioning:
- Central: y: -5 to +5
- Ahead of midfield: x: 25-35 (isolated)
- Drops deep occasionally: x: 15-20 (link play)

### Playmaker (Creative Midfielder)

Positioning:
- Between lines: x: 0-15 (space to receive)
- Central or slightly wide: y: -10 to +10
- Always showing for ball (2-3 passing options nearby)

### Ball-Playing Defender

Positioning:
- Slightly higher: x: -32 to -28 (comfortable on ball)
- Steps into midfield: x: -20 to -15 (when in possession)
- Wide angle: Receives passes from GK at y: ±10 to ±15

## POSITIONAL VARIANCE & REALISM

### Breaking Perfect Symmetry

**CRITICAL RULE**: Add variance to ALL positions

Individual Player Variance:
- x-position: ±1 to ±3m from "ideal" position
- y-position: ±1 to ±3m from "ideal" position
- Even in formations: No perfect lines

Example (Back 4):
- Instead of: x: all at -35, y: at (-20, -8, 8, 20)
- Realistic:
  - LB: x: -34, y: 21
  - LCB: x: -36, y: 9
  - RCB: x: -35, y: -7
  - RB: x: -33, y: -19

Contextual Adjustments:
- Ball side: Players shift ±3-5m toward ball (y-direction)
- Pressure: Compress spacing ±2-3m
- Space: Expand into available space ±3-5m

### Intertwining Teams

**CRITICAL RULE**: Teams are MIXED, not separated

In midfield:
- Team A midfielder: x: 5, y: 10
- Team B midfielder: x: 7, y: 12 (only 2-3m away)
- Team A midfielder: x: 3, y: 5
- Team B midfielder: x: 4, y: 8

In attacking third:
- Team A attacker: x: 40, y: 5 (making run)
- Team B defender: x: 41, y: 6 (tracking)
- Team A attacker: x: 38, y: -8
- Team B defender: x: 39, y: -7 (tight marking)

**NEVER**: Team A all at x: 0-20, Team B all at x: -20-0 (separated)
**ALWAYS**: Teams interleaved, mixed positions

### Dynamic Positioning (Not Static)

Players react to:
- Ball position: Shift toward ball (±5-10m)
- Opponents: Mark or avoid (±2-5m)
- Space: Exploit gaps (±5-15m)
- Tactical instruction: Press, drop, hold (±10-20m)

Example (Ball moves from x: 0 to x: 20):
- Defenders: Step up from x: -35 to x: -25
- Midfielders: Push from x: -5 to x: 5
- Forwards: Hold or check back from x: 25 to x: 20

## CRITICAL CONSTRAINTS

1. **Goalkeeper Always Deepest**: Team A GK at highest x (≈50-52), Team B GK at lowest x (≈-50 to -52)
2. **Set Piece Rules Non-Negotiable**: Penalties, corners, free kicks MUST follow exact positioning
3. **No Player Stacking**: No two players within 2m of same (x, y)
4. **Pitch Bounds**: All x: [-52.5, 52.5], y: [-34, 34]
5. **Variance Always**: Add ±1-3m to all non-GK positions
6. **Teams Intertwine**: Mixed positions, not separated blocks
7. **Context Matters**: Set pieces vs open play vs transitions = different positions
8. **Realism Over Geometry**: Natural, asymmetric positions > perfect shapes

Use this knowledge to generate REALISTIC, TACTICALLY INTELLIGENT, DYNAMICALLY POSITIONED football match snapshots.
`;
