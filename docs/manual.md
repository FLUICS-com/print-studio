# FLUICS PRINT Studio v1.24: User Manual

PRINT Studio runs in your browser and sends label print jobs to your label printer. Nothing is installed and none of your label data is stored on a server by PRINT Studio: the configuration, the pasted data and the audit log live in your browser's local storage. Only the finished label content is sent to the printer: through the FLUICS PRINT cloud API, by USB or over your network.

PRINT Studio is open source under the MIT License. Source code and the latest version are at https://github.com/FLUICS-com/print-studio. The software is provided as is, without warranty. Always make a test print and check the content of every printed label (text, dates, numbers, barcodes and QR codes) before you use it. You are responsible for the content of your labels; to the extent permitted by law, FLUICS GmbH accepts no liability for incorrect, incomplete or unreadable label content or for any damage resulting from it.

## 1. Requirements

- A current browser (Chrome, Edge, Firefox or Safari), on a computer, phone or tablet.
- For printing through FLUICS Cloud Print: a Cloud Print Access Key. Request one at connect@fluics.com. USB and network printers need no key (see 4.1).
- Internet access for printing, and for the first load of the Excel reader, of the barcode drawing in the label designer, and of each free font you choose. Copy and paste and CSV files also work offline.

## 2. Installation and first start

Nothing to install: open PRINT Studio's web address in the browser.

- Everyone keeps their own configuration in their own browser. A team folder (see 4.3) or a configuration file brings colleagues onto the same designs and settings.
- **On a phone or tablet**: open the web address in the mobile browser and add it to the home screen. The layout adapts to narrow screens; the Print column moves below the content.

First start:

1. Open PRINT Studio. **Tour** (top right, yellow until you have finished the tour once) starts the guided tour, the book icon opens this manual, the gear icon opens the settings; the version number is in the footer. On the very first start a card offers a **guided tour**: **Show me around** walks through choosing Single Print, starting a label, choosing the label size (an empty Type 1 label), adding text, connecting a printer and the team folder (optional, in Settings, Team folder), about two minutes. A yellow ring shows where to look; most steps go on by themselves once you have done them (a short *Well done* first). In the printer step the tour follows you into the settings, to **Connect printer**. **Skip tour** ends it at any time, and nothing is printed. **No thanks** closes the card for good; the tour can be started again any time with **Show me around** at the top of this manual. Table Print, Batch Print and Label Bundles each show one short hint the first time they are opened (**Got it** closes it). **Reset** in the settings offers the tour again.
2. As long as no printer is connected, the printer field in the Print column shows a link *No printer connected · Connect printer* that opens the right place: the gear icon, section **Connect printer** (the first one, highlighted until then). Open **Network printer (LAN)** and click **Find printers** for a printer in your network, or open **USB printer**. For cloud printing, open **Cloud printing**, enter your Cloud Print Access Key and click **Save and load printers**; the key is masked, the eye icon shows it. The field is deliberately not a browser password field, so no browser offers to save the key as a password. Under **General**, pick your date format and whether label sizes are shown in inches or millimetres.
3. Look at **My label designs** in Single Print & Designer. A fresh installation already contains the FLUICS demo setup: the designs *Type 1 - text only*, *Type 1 - qr code*, *Type 12 - cryo tube*, *Type 4 - visuals*, *Type 6 - GHS*, *Type 7 - GHS*, *Type 8 - barcode*, *Type 13 - histo barcode* and *Type 11 - PCR*, plus two example bundles. Matching labels and ribbons are at https://fluics.com/labels.
4. If you received a configuration file (`fluics-print-studio-config-….json`), import it in the **General** section → Import. Designs, placeholders, bundles and printer names are restored; a shared file contains no Cloud Print Access Key, so enter your own under **Connect printer**.

## 3. Printing

The four buttons in the header are the four ways to define what gets printed; the yellow one is active. **Single Print & Designer** is where labels are designed and individual labels are printed. **Table Print**, **Batch Print** and **Label Bundles** print multiple labels: they use a saved design as it is and fill its placeholders from a table, a count or a set of labels.

In the designer a placeholder is written as code, for example `${BATCH_ID}`. Wherever labels are filled and printed, it shows without the signs but spelled exactly the same: *BATCH_ID*. The grey `${…}` beside the heading is a reminder of the code.

All four share one layout. **Label design** at the top chooses the label design (its placeholders drive everything below). In Table Print, Batch Print and Label Bundles, a click on it opens all your designs with a preview of each label; click the one to use. **View or edit** beside it opens that design in the designer, and saved changes apply to every mode that uses it; Table Print lists the placeholders the design expects after *Fields to fill in* until a table is loaded. Below it, the left column holds what the mode needs (the label designer, or the data and, in Batch Print and Label Bundles, the table of the labels that will be sent), and the **Print** column on the right holds the printer, the rendered label, warnings and the Print button; on wide screens it stays in view while you scroll. On phones the Print column follows below the content. Design and printer are remembered **separately for each mode**, so Single Print can use a different label and printer than Batch Print; in Label Bundles every bundle has its own design.

| Mode | Use it when | One label per |
|---|---|---|
| **Single Print & Designer** | You need one label right now, or want to design a label | The one label |
| **Table Print** | Every label has its own values: paste a table from a spreadsheet, upload an Excel or CSV file, or make your own | Row of the table |
| **Batch Print** | You print several labels with the same content, optionally with a running number | Label (1…N) |
| **Label Bundles** | A fixed set of labels that share their content and differ in one field | Label type × its count |

Click a card to switch. A fresh installation opens in Single Print with the choice of label size; afterwards the last used mode is remembered.

### 3.1 Single Print & Designer

Single Print & Designer (the first button) is the place to **design labels and print a single label**; all label designs are created and changed here, for every print mode. It is one workspace: the design choice as a bar at the top, the **Designer** on the left, with the name and Save in its first row, and on the right a column with **Placeholders** (one value each) and **Print** (number of labels, printer and the Print button). On wide screens the right column stays in view while you scroll, so Print and Save are always next to the label; on phones it follows below the label.

What the design (or the ZPL code) shows is what gets printed, also before it is saved. The audit log then adds *(unsaved)* to the design name.

#### Choose or start a label

Start a new label, or open a saved one: **My label designs** shows your saved designs with a preview of each label; a click on a label opens it. **New Label Design** (the button on the left) asks for the size of the label you print on. Each tile shows a FLUICS label size drawn to its shape, its typical uses and the label types it fits; a click on the tile starts an empty label of that size (on the GHS sizes it starts with the GHS design). The new label already has a name made of its size, its label type and the date, for example *25.4 × 12.7 mm (Type 1), 31Dec26*. The name follows when you choose another size or type; write your own at any time. Ready examples for some sizes are under **My label designs**. **Custom size** starts a label with your own width, height and margin. The GHS labels are: **35 × 65 mm GHS (Type 6)** and **54 × 100 mm GHS (Type 7)** start a hazard label with four pictogram places. *I have ZPL code* below the sizes is for label code from elsewhere. While no design is chosen, for example on the first visit, this choice is shown right on the page. *I have ZPL code* opens an empty code field for ZPL from elsewhere. Choosing another design or another print mode asks first when there are unsaved changes. Reloading the page drops them without asking.

#### The label

The switch at the top of the label changes between **Visual** and **Code** (the ZPL code). The small **i** next to it explains the canvas.

**Visual** shows the label on a canvas:

- **Label size** (the first button of the toolbar) opens a list with a picture of each label: a row for each FLUICS label type with its size (width × height as the label comes out of the printer) and its colours, or **Own size…** with width, height and margin. A click on a colour sets size, type and colour at once. Own sizes have colours too, white unless you choose another. **Save size** keeps an own size in the list under a name (Saved sizes); **Remove size** takes it out again. The large labels (Type 6 and 7) are upright, because they run through the printer with the narrow side across; rotate elements to read along the long side. When you choose a size that is taller than wide, PRINT Studio shows it turned, so text along the long side reads across the screen. **Rotate label view** next to the size changes this for any label (only its icon when there is little room); each click goes on to the next view: upright, turned with the reading top at the printer's left edge, turned with it at the right edge. Only the view turns, the label prints the same; new elements read across the screen as shown. The GHS sizes are always shown turned (90°), as the label reads (the button is off), with the red diamonds of the label drawn on the canvas.
- **Add**: the buttons **Text**, **Code** (**QR code**, **DataMatrix** and **Code 128**), **Line**, **Box**, **Draw**, **Image** and **Icon** add an element: a press lifts a yellow chip off the button: drag it onto the label and let go to place the element there, or click the button and the chip stays on the pointer until you click on the label (Esc or a click elsewhere cancels). With the keyboard, Enter adds it at the top left. **Image** also opens the file picker on a click, and picture files can be dragged onto the label from a folder. Drag it to move it, drag any of the four blue corners to resize it (the opposite corner stays in place); on a touch screen the corners are larger blue dots, and **two fingers** anywhere on the label make the selected element larger or smaller around its middle. Use the arrow keys to move it by 1 dot (with Shift by 10), Delete to remove it, the undo arrow (Ctrl+Z / Cmd+Z) to step back and the redo arrow (Ctrl+Y, or Ctrl / Cmd+Shift+Z) to bring an undone change back.
- **Typing text on the label**: a new text element opens a field on the label straight away, so you can type the text in place. Later, click a selected text again (or double-click it) to change it. Enter keeps the text, Esc restores it. Size, font, rotation and position stay in the panel below the label.
- **Several elements at once**: Shift-click (or Cmd / Ctrl-click) elements to add them to the selection or take them out again, or drag a box on an empty part of the label: every element it touches is selected (Ctrl+A / Cmd+A selects all, Esc none). Drag one of them or use the arrow keys to move them together; Delete removes them all. Settings that all of them have, for example font, font height, rotation or colour of several texts, are shown below the label and change all of them at once; *Different* means their values differ.
- **Duplicate** (the icon with two squares in the panel of the selected element, or Ctrl+D / Cmd+D) copies the selected element or elements a little lower right, with all settings; the copies are selected, ready to be dragged into place.
- **Delete** (the red bin icon next to it, or the Delete or Backspace key) removes the selected element or elements.
- The fields below the canvas change the selected element: content, position, size, rotation (not for QR codes). A QR code has **Error correction** instead, with the share of the code that may be damaged or covered and it still scans: *L 7%* (the default in PRINT Studio, the smallest code), *M 15%* (what Zebra calls the standard level), *Q 25%* or *H 30%*. A higher level makes the code larger with the same module size; use M or higher for labels that get scratched, wet or frozen. Click a placeholder such as `${NAME}` to insert it; anything you write as `${…}` becomes a placeholder. Positions and sizes are in printer dots; X and Y are the top left corner of the element as the label is shown. 300 dots are 25.4 mm.
- **Font** of a text element: **Proportional** (the printer's scalable font, the default) or **Monospace**, where every character is equally wide, for example for IDs that should line up. Monospace uses the printer's built-in fixed-width fonts, which come in fixed heights (18, 26, 36, 52, 54, 72, 78 … dots): the nearest one to the entered font height is used and shown. On the canvas a similar font stands in, set to the printer's character width. ZPL with `^A@…,E:F.TTF` is taken over as Fira Mono.
- **Tested free fonts**: **Inter** and **Fira Mono** (every character equally wide) are tested by FLUICS for laboratory use. They follow the two printer fonts in the *Font* list and come with the app.
- **Other free fonts**: the *Font* list shows every font in its own look. Type to search, also for a kind such as *Narrow* or *Monospace*. For every font except Proportional and Monospace PRINT Studio draws the text and sends it as a picture, for the resolution of the printer, so any printer can print it.
    - The other free fonts, also for Arabic, Chinese, Japanese and Korean, are loaded from the European font server Bunny Fonts (fonts.bunny.net) when you choose one or open a design that uses one, and then stay in this browser. Your label content is not sent there.
    - Some free fonts lack symbols such as ≤, → or ≈. PRINT Studio takes these from Inter. Rare Chinese and Japanese characters can be missing: the designer and the print check name them.
    - **Add own font…** at the end of the list adds a TTF or OTF file, for example your company font.
    - Placeholders, text blocks, rotation and *Invert* work as with the other fonts, in all print modes.
    - Proportional and Monospace are sharper and need less data. Do a test print before you use small text in another font.
    - An own font stays in this browser. Designs, exports and the team folder contain only its name, because many font licenses do not allow passing the file on: colleagues add the same font themselves. Use only fonts your license allows.
    - If an own font is missing, or a free font cannot be loaded, the canvas says so and the label is not printed. If the font lacks a character, PRINT Studio names it and asks before printing.
    - In the ZPL code a text in a free or own font is a note (`^FXFONT,…`) that PRINT Studio turns into the picture, or into the printer's own font, when printing. Other software that gets this ZPL leaves the text out.
- **GS1 barcodes**: select a Code 128 or DataMatrix element and click **GS1** in the Plain / GS1 switch next to *Content* (GS1-128, GS1 DataMatrix). A selected QR code offers *Make it a GS1 DataMatrix*, because GS1 uses DataMatrix and Code 128, not QR codes. Write each value after its application identifier, for example `(01)09501101530003(17)${DATE}(10)${BATCH_ID}(21)${SN}`; the buttons below the content insert common identifiers (01 GTIN, 10 batch or lot, 17 expiry date, 15 best before, 11 production date, 21 serial number, 30 count). When printing, PRINT Studio fills in the values, prints dates as YYMMDD whatever the date format of the app is, adds the separators (FNC1) that scanners need after fields of variable length, and checks the data: digits and length of fixed fields, the check digit of a GTIN, valid dates and the characters GS1 allows (no spaces). A label with a mistake is not printed; the message names the field. GS1-128 prints the readable text below the bars. The canvas shows the code with the current values and warns about mistakes already while designing.
- **Icon** opens the symbol palette below the toolbar, in two groups: **GHS, ISO 7000, ISO 15223-1, EU cosmetics** (the GHS pictogram first, then the standard symbols and the EU cosmetics jar) and **Other** (own drawings). A click on a group's heading closes or opens it; this is remembered in this browser. Drag a symbol onto the label to place it there. The palette stays open for the next symbol until you click Icon again or its ×; **Code** opens its three codes in the same way. A selected symbol shows its meaning and ISO number (or other source), what usually goes next to it and its settings (for the open jar the months). The symbols, in this order:
    - **Calendar** and **Clock**: date and time (drawn with the printer's own lines).
    - **Hourglass**: use by / best before date (ISO 7000-2607; on cosmetics in the EU, Regulation 1223/2009, for products that keep 30 months or less).
    - **Open jar**: period after opening (PAO) on cosmetics that keep longer than 30 months. The months are printed inside the jar, for example *12M*; enter them under *Months in the jar*. Use a width of at least 60 dots so the number stays readable.
    - **User** (next to the name of the user), **Heart**, **Star**, **Sun**, **Snowflake**, **Smiley**, **Pizza slice**, **Ice cream**, **Drink**, **Cup**, **Horse**, **Donkey**, **Rabbit**, **Rat**, **Frog**, **Mouse**, **Zebrafish**, **Drosophila** and **Worm** (animals), **Leaf** (plant), **Cell** (cell culture), **Yeast**, **Bacteria**, **Virus**, **Phage**, **Antibody**, **Plasmid** and **DNA**: own drawings.
    - **Temperature limit** (ISO 7000-0632), **Keep away from sunlight** (ISO 7000-0624), **Keep dry** (ISO 7000-0626), **Biological risks** (ISO 7000-0659).
    - **Manufacturer** (ISO 7000-3082, the filled factory) and **Date of manufacture** (ISO 7000-2497, the outline factory), **Batch code LOT** (ISO 7000-2492), **Catalogue number REF** (ISO 7000-2493), **Serial number SN** (ISO 7000-2498).
    - **IVD** (in vitro diagnostic medical device, ISO 15223-1 5.5.1), **MD** (medical device, 5.7.7), **UDI** (unique device identifier, 5.7.10), **Do not re-use** (ISO 7000-1051) and **Consult instructions for use** (ISO 7000-1641).
    - The ISO symbols and the jar are the public domain drawings from Wikimedia Commons. All symbols except calendar and clock are printed as dots like an image, and thin lines are widened a little at small sizes so they print without gaps. On the canvas they are drawn smooth; the printed dots are the same shapes, at 300 dots per inch. Set the width in dots (40 dots are 3.4 mm).
    - The panel says what usually goes next to a symbol, as a text element, for example the date next to the hourglass or the lot number next to LOT. A symbol alone is not always enough: on food in Germany the words *mindestens haltbar bis* must be printed, not only the hourglass.
- **GHS hazard pictograms**: the first symbol under **Icon** is the GHS pictogram, one tile for all of them. On the GHS sizes, drag it onto a diamond of the label: it snaps into the diamond and takes its place (top, left, right or bottom). In its settings, choose the pictogram (GHS01 to GHS09) or **NO GHS SYMBOL**, or fill it from a placeholder such as `${GHS}`. A placeholder value names the pictograms, for example `GHS02` or `GHS02, GHS07`; the pictograms are given to the places in the order top, left, right, bottom, so `GHS02, GHS07` puts the flame at the top and the exclamation mark on the left. **Diamond (order in the value)** sets which of the four it shows, also when it is placed by hand. A place without a pictogram prints **NO GHS SYMBOL**. This works the same in Batch Print and Table Print: a column `GHS` with `GHS05, GHS06, GHS09` fills three places. The red diamonds are printed on the GHS labels already: the canvas shows them, the printer and the PDF do not.
- **Turned labels (GHS sizes, and labels shown turned with Rotate label view)**: the label is designed as it reads, so it leaves the printer turned by 90°. Rotation, arrow keys and Align work as seen on the screen. When an element gets larger (typing, size, block width), it keeps its top left corner as shown and grows to the right and down; a turned text keeps where its reading starts. This also holds when placeholders are filled in: left-aligned lines stay left aligned for every value, without a block width. A design saved before version 1.23 prints as before; change something in it once, check the alignment and save it. **Save label as PDF** gives pages as the label reads.
- **Draw** switches the label to a pen and opens the pen tools in the same panel as Icon and Code: draw with the mouse, a pen or a finger, choose a thin, medium or thick line (the three line icons), or the eraser icon and wipe over a line to remove that part (the pen icon switches back). Clicking the pen icon while drawing switches the colour of the drawing: black, white (only the lines print white, so they show on something black) or inverted (the lines turn what is under them around); the dot next to the pen shows which. The drawing keeps this colour, and it can still be changed later under **Colour**. The undo arrow next to the label size takes back the last line or erase, the redo arrow brings it back. **Done** (also Esc, the × or a click on Draw again) turns the drawing into one element around what was drawn, which can then be moved, resized, turned and coloured like a picture. Until **Done** is clicked, a warning shows beside **Print label**, and neither printing nor **Save label as PDF** starts. **Edit drawing** in its settings (or a double click on it) opens the lines again to add more or erase parts.
- **Turning pictures, icons and drawings to any angle**: drag the round handle next to the selected element. It stays where the top of the element points to, so you see how far it is turned. Turning holds for a moment at every 45°; with Shift it turns in steps of 15°. Or type the angle in degrees into **Rotation** in the settings below the label (0 sets it straight again); **+90°** adds a quarter turn. The dots are drawn anew from the picture at each angle, so turning it several times costs no quality. Very small icons print with slightly rough edges at odd angles. Text, codes, lines and boxes turn in 90° steps only (QR codes, lines and boxes not at all), because the printer draws them itself.
- **Element settings with icons**: **Rotation** of text and codes (the letter A in four turns), **Block align** (left, center, right) a text's **Font** (proportional or monospace), a box's **Fill** (outline or filled) and a line's **Direction** (horizontal, vertical, diagonal down or up) are buttons: click the one you want. **Colour** is one button with a dot like the pen's: each click gives the next colour (black, white, invert).
- **Snapping**: while you move an element, a pink line shows when it lines up with the dotted margin, the centre of the label or the edge or centre of another element, and it snaps there. On Type 11 and Type 12 labels the margin of each part counts. Hold **Alt** (**Option** on a Mac) to move freely, or use the arrow keys for single dots.
- **Align**: with an element selected, the buttons under the label align it to the printable area inside the dotted margin: left, centre or right, top, middle or bottom. On Type 12 labels the dotted line follows the circle and the rectangle, and one element aligns inside the shape it sits in. Type 11 labels (PCR strips) show the hole for the tube, the perforated fold and the tab at the right, with one dotted field on each side of the fold; the app says when something lies over the hole, where nothing is printed. With several elements selected they align to each other, and three or more can be given equal gaps from left to right or from top to bottom. Text counts by its letters, without the line space below them. Undo (Ctrl / Cmd + Z) takes an alignment back.
- **Layer order**: elements added later print on top of earlier ones. Right-click an element on the label for **Bring to front**, **Bring forward**, **Send backward** and **Send to back** (also Ctrl / Cmd + `]` and `[`, with Shift to the front or back). With several elements selected, they move together.
- **Colour of text**: *Black* or *Invert*: black on the empty label, white over anything black below it, for example white text on a black box (ZPL `^FR`). Put the box below the text with **Send to back**.
- **Colour of icons, symbols and pictures**: *Black*, *White* (only the symbol prints white, nothing black is added: put it on a black box below it) or *Invert* (black where the label is white, white where something black is already printed below it; ZPL `^FR`).
- **Box** and **Line** draw shapes. A box is an **Outline** with its **Line width**, or **Filled**; **Round corners** (0 to 8) rounds its corners. A line is horizontal, vertical or diagonal, with its length and line width. Drag a blue corner to resize. **Colour**: *Black*, *White* (for example a white line across a black box), or *Invert*: black where the label is white and white where something black is already printed below it, for example white text inside a black bar. Only elements lower in the layer order lie below it: bring the box to the front over the text it should invert (ZPL `^GB`, `^GD`, `^FR`).
- **Image** adds a picture from a file (PNG, JPEG, GIF, WebP or SVG), for example a logo or licensed ISO symbols. Click **Image** to choose the file, or drag a picture file from a folder (Finder, Explorer) onto the label: the label area is highlighted while the file is over it, and the picture is placed where you drop it. A picture on the clipboard (a screenshot, a copied logo) can also be pasted with Ctrl+V / Cmd+V while the designer is open and no text field is selected. It is printed as black and white dots (ZPL `^GF`), and the canvas shows exactly these dots. **Width** sets the size (the height follows the picture; dragging a blue corner works too), **Black below** sets the grey value below which a dot prints black (higher makes it darker; coloured areas may turn black or white). **Replace picture…** keeps size and position. The picture is stored with the design, which makes it larger, and images turn in 90° steps (Rotation). Pictures are sent compressed; a label above about 30,000 characters of ZPL is flagged in the designer and asks before printing, because very large labels can fail to reach the printer. Use pictures with clear contrast, and check small ones with a test print.
- **Own icons**: select a picture or a drawing on the label and choose **Save as own icon…**. What prints black becomes plain black, the empty border is cut off, and the icon is in the **Icon** palette under **Own icons** for all designs in this browser (up to 100). The × on an icon removes it from the palette; designs that use it keep it. Own icons are part of an exported configuration.
- **Text blocks**: with a **Block width** above 0, text wraps inside the block (the up arrow next to 0 starts the block at the current width of the text), at spaces, in long words after a hyphen and otherwise anywhere, with the chosen alignment. PRINT Studio breaks the lines itself when printing. The outline of a selected block shows the room of all its lines (**Max. lines**), also when the text fills fewer. If the text needs more than **Max. lines**, the lines that do not fit are not printed. PRINT Studio warns on the label and beside Print, and asks before printing. **Block align** needs a block width. In a text block turned by 90° or 180°, the first line stays in place when the text has fewer lines.
- The **dotted line** is the recommended margin. Elements may cross it, a warning then says that parts near the edge can be cut off. A QR code can start 10 dots below the label edge at the highest.
- Placeholders without a value are shown **grey**, as `${NAME}`, also inside a longer text such as `CAS# ${CAS}`: they print nothing until a value is entered (or a sample value is set). If the name of an empty placeholder is too long for its text block, it is drawn narrower, so you always see it.
- The canvas is drawn in your browser, nothing is sent out. The printer's own font differs slightly: check every design with a test print, and that all codes scan. A DataMatrix code cannot contain a backtick character.

Designs are made for 300 dpi. For a printer with another resolution (203 or 600 dpi) PRINT Studio converts the label when printing, so it keeps its size in mm: positions, texts, shapes and pictures. QR codes, DataMatrix codes and barcodes consist of whole printer dots, so they can come out somewhat larger or smaller; the line below the printer says by how much. Text in the printer's own fixed-width fonts prints in the nearest size the printer has. The preview, the PDF and the canvas show the label as designed. Make a test print and scan the codes.

**Code** shows the ZPL code the design produces, or the code of a design written in ZPL. You can change it and print it as shown. Width and height above the code are used for the preview in the Print column; the resolution is always 300 dpi.

- ZPL that was not made in the designer (pasted, or changed by hand) is **converted** when you switch to **Visual**: texts (also text blocks with their line spacing, `^FH` escapes, `^LH` offsets, font widths and the printer fonts A to H, measures in mm or inches with `^MU`, right alignment in `^FO`, the label shift `^LS` and labels printed upside down with `^POI`), QR codes, DataMatrix (also GS1 with an escape character), Code 128 (with its text line, also GS1-128), boxes, lines, circles, ellipses and pictures (`^GFA`, also compressed) are taken over. A printer font keeps its letter as a third choice under **Font**. Other barcodes (EAN-13, EAN-8, UPC-A, UPC-E, Code 39, Code 93, Code 11, Codabar, Interleaved and Industrial 2 of 5, PDF417, Aztec) become pictures of their dots: they print the same, but their content cannot be changed. A yellow note lists what was **left out** (for example MaxiCode and other barcode types, those barcodes when filled from a placeholder, stored graphics, mirrored labels `^PM`, half resolution `^JMB`, special characters in other character sets than `^CI28`, `^PQ` copies, `~` printer commands) and what was **changed** (for example fonts stored in the printer become the scalable font 0, `^FT` baselines become top edges, darkness and speed become the designer's standard `^MD30` and `^PR2`). Check the label before saving; **Back to the original ZPL** in the note undoes the conversion. Staying in the ZPL view keeps the code exactly as it is.
- **Pasted ZPL** may contain `^XA` and `^XZ`, they are removed. Code with more than one label is refused. Commands that can change the printer or its stored data (for example `^JUS`) are named in a warning. Every `${NAME}` becomes a field under Print. The printer settings (`^MT`, `^MD`, `^PR`, `^PW`, `^LH`) are printed as pasted: add those of your other designs if they are missing.
- In pasted ZPL, a word that is wider than its `^FB` text block is split by the printer, which can print an extra character there (seen as ð on a FLUICS printer). Designed labels avoid this.

#### Label design: name and saving

The first row of the designer holds the name and **one Save button**; designs are saved in this browser, not on the print server. The button is yellow while there is something to save. After printing a design with unsaved changes, the same button is also offered below the print message. If you close or reload the page without saving, your changes are there again the next time you open PRINT Studio in this browser, still unsaved: save them, or click **Back to the saved version** (**Discard** for a new label). They are not part of an exported configuration. A new label has **Save as new design**. For a saved one it says **Update design** (overwrites it) while the name is unchanged, and **Save as new design** (keeps it and adds a new one) as soon as you change the name. If you change the label size and the name mentions a FLUICS label type that no longer fits (for example *Type 4* on a 25.4 × 12.7 mm label), a yellow hint under the name says so and offers the corrected name (*Use "Type 1 …"*); the name is never changed without that click, and the corrected name saves a new design next to the old one. Renaming a design is done under **My label designs**. Saved designs are available in all print modes. **Share** next to it passes the design on (see *Sharing label designs* in 4.4). **My label designs** above the designer is also the place for copying, sorting and deleting; in the other print modes it is the last entry of the design list.

#### Print

One field per placeholder of the label, named after it (*NAME* for `${NAME}`). The small switch on the right of each name changes between text and date. The values appear on the canvas while you type and are remembered. **Identical labels** prints the label 1 to 100 times; for more, use Batch Print. They go to the printer as copies (`^PQ`), up to 10 per print job, all jobs in one request: 25 labels are 3 jobs (10, 10, 5), which the printer runs without a pause between labels. From 11 on, the labels are numbered like in Batch Print, so a print range works and a print result names the labels that did not print (for example *Labels 11-20 were not printed*). From 20 on, a hint next to the field links to Batch Print, which also numbers the labels. Leave it empty to use the number in the ZPL code, if there is one, otherwise 1. The field empties itself when you change the label or the print mode.

Below follow the **printer**, the **label preview** and **Print label** / **Save label as PDF**. The preview is drawn in your browser (see 3.5).

### 3.2 Table Print

Table Print prints one label per row of a table. The left column holds the data and, once loaded, the table. There is no separate table of labels: the grid is it. Its **#** column is the label number used by the print range; empty rows print no label and show a dash. The **Edit label designs** links open the design editor whenever a placeholder is missing.

#### Data

Three tiles offer the usual ways to a table. The line **Other ways** below them has the rest: **Google Sheet**, **Team folder** (with a team folder, see 4.3), **AI assistant** (see *Copy for AI*) and **Spreadsheet with print links**. The Print box shows the printer and the label first; the print buttons appear once there is a table.

- **Paste a table**: select the cells in Excel or Google Sheets (with or without the header row), or copy the answer of an AI assistant (see **Copy for AI** below), and press Ctrl+V / Cmd+V anywhere on this page. The data is read immediately. A click on the tile opens a text field to paste into instead. Tab, semicolon and comma separated text is recognised automatically.
- **Upload a file**: click the tile and pick an .xlsx, .xls or .csv file, or drop the file onto the box. For Excel files with several sheets, a sheet selector appears next to the data summary. Numbers arrive as Excel shows them (an ID shown as 00042 stays 00042, 50 % becomes 50%), without thousands separators and with a decimal point. Date cells become dates, with the time when the cell shows one.
- **Make your own table** opens an empty table with one column per placeholder of the selected design and five rows. Type the values directly into the grid; **Enter** in the last filled row, or **+ Row**, adds another row.
- **Google Sheet** (under *Other ways*): reads the rows of a sheet you published. In Google Sheets, choose **File**, **Share**, **Publish to web**, then your sheet and *Comma-separated values (.csv)*, click **Publish** and copy the link. Paste it into the field and click **Load**. **Load again** below the table reads the sheet once more and keeps the column assignments; if you changed the table here, it asks first. Changes in Google Sheets can take some minutes to arrive. The browser reads the sheet straight from Google, and only when you click. Columns without any value are left out. This needs PRINT Studio at a web address: opened as a file on your computer, Google refuses it; copy and paste the rows instead.

**A published sheet is public**: anyone who has the link can read it, without signing in. Do not publish patient data or anything confidential; copy and paste those rows instead. To end it, choose **Publish to web** again and **Stop publishing**. The normal link of a sheet (from the address bar or **Share**) does not work here. A configuration to share does not contain the link, a private backup does.

A yellow note above the table names cells that may have lost something on the way: numbers with more than 15 digits (Excel keeps only 15; format the column as Text before entering them), values the spreadsheet shortened (1.2E+17 or ####), and CSV files in an older character set (check ä, ö, ü, µ; better save as *CSV UTF-8* in Excel).

**First row contains column names** shows above a pasted or uploaded table. Leave it ticked when your first row is a header. Untick it if the data starts immediately; the columns are then called Column A, B, C. Switching it after loading keeps every column's assignment (the columns do not move). The app remembers the setting for the next paste or upload, also after **Remove data** and after reloading the page.

After loading, the box shows the source (Clipboard or file name), the number of rows and columns and the table, with the buttons **View original data** and **Remove data** below it. **View original data** shows, read-only, exactly what was pasted or read from the file: every row with its Excel row number and column letter, the header row marked in blue, before any change you make in the table (the first 300 rows are shown). Use it to check what the app actually received, for example when a value looks different in the table. It is kept when you reload the page, but not written to configuration exports. **Remove data** deletes the table, including cells you changed, after asking, and shows the tiles again: use it to start over or to load other data. Your column assignments are remembered (see below), so a sheet with the same column names is mapped the same way again.

#### Print links for Excel and Google Sheets

For printing from the same spreadsheet again and again, let PRINT Studio make one for your design: choose the design and click **Spreadsheet with print links** below the tiles. An .xlsx file is saved. Open it in Excel, or upload it to Google Drive and open it in Google Sheets. It has one column per placeholder, an example row and a second sheet with instructions.

- **One label:** click **Print** in its row. PRINT Studio opens the design in Single Print with the values filled in. Check the label, then print.
- **Many labels:** click **Print list** in the first row. PRINT Studio opens Table Print and shows the steps: go back to the spreadsheet, click a filled cell, press Ctrl+A / Cmd+A and Ctrl+C / Cmd+C, then click **Paste rows** in PRINT Studio. Empty rows and the Print column are left out. For only some labels, copy just those rows, with or without the header row. The browser may ask once whether PRINT Studio may read the copied text. The link cannot carry the rows itself, it would get too long.

A link only fills in values, it never prints. Placeholders that are not in the link are named below the label, so you can check them. Good to know:

- **The design must be saved in the browser that opens the link.** The link carries a short code of the design, not the design itself. Colleagues need the design too: share it with them after you made the spreadsheet (see **Sharing label designs**), or save it to the team folder. Sharing keeps the code; **Make a copy** makes a design without it.
- **PRINT Studio must be open on a web address**, not as a file on your computer. A file keeps its own designs and a spreadsheet cannot open it.
- **Excel allows 255 characters in such a link.** Longer rows show *Too long, use Print list* instead of **Print**.
- **Dates**: type them as YYYY-MM-DD. They are printed in your date format. Date cells from Excel work too. Google Sheets passes a date as the cell shows it, so use that format there as well.
- The values are in the link after `#`, a part browsers do not send to the web server. PRINT Studio removes them from the address bar after reading. The browser may still keep the link in its history.
- Placeholder renamed or added? Make a new spreadsheet.

#### Copy for AI

Use your own AI assistant (ChatGPT, Claude, Copilot or another one) to prepare labels. Choose the design and click **AI assistant** below the tiles. Paste the text into a chat and say which labels you need, for example a list from your notes.

- **1 to 3 labels:** the assistant gives you a link for each label. It opens Single Print with the values filled in.
- **More labels:** the assistant gives you a table. Copy it, open the link below it and click **Paste rows**. You can copy the whole answer: only the table is taken over.
- **Always compare the label with your own data before printing.** An assistant can mix up an ID or a date, or write a wrong link. A link never prints.
- **Privacy:** the copied text holds the name of the design, its placeholders, its short code and the address of PRINT Studio, but no values. What you type in the chat goes to the provider of the assistant. Follow the rules of your lab for sample and patient data.
- PRINT Studio sends nothing to an AI service and needs no key for it.
- The links need the design in the browser that opens them, like the print links above. If PRINT Studio is open as a file, the assistant only makes tables.
- Placeholder renamed or added? Copy the text again.

#### Columns and rows

This is the table that will be printed. Two things happen here:

**Column mapping.** Above every column there is a dropdown listing the **placeholders of the selected label design**, by name, for example *PRODUCT_NAME* or *BATCH_ID*. Pick the placeholder the column fills. Only the placeholders of the selected design are offered; a column still set to a placeholder the design does not have is marked *(not in this design)*. Columns whose header matches a placeholder or a variable name (in English or German, for example Produkt, Charge, Test, Datum, Name) are mapped automatically; check the result and correct it where needed. Mapped columns are shown with a blue header, ignored columns are grey. Each placeholder can be taken from one column only. **Your choices are remembered** by column name: when you paste or upload a sheet with the same column names again (also after reloading the page or clicking Clear, and in any column order), the columns get the same placeholders, and a column you set to *Ignore column* stays ignored. Your own choice always wins over the automatic matching. Without a header row the choices are remembered by column position.

When a placeholder of the design has no column, a line above the grid says so (*No column yet, printed empty: USER*); it also names columns set to placeholders the design does not have. When every placeholder has a column, the line is not shown. Each missing placeholder is a button (*+ DATE*): it asks for one value (for example the user name, or today's date) and adds a column filled with that value in every row. Change single cells afterwards if needed.

Every row prints exactly one label. If you need several labels for one entry, list it on several rows (for example with a sample number column mapped to the counter placeholder), or use Batch Print or Label Bundles.

**Editing.** Click any cell to change it; the preview updates while you type. Further tools:

- **⤓ (appears when hovering a cell)**: copies that cell's value into all rows below it.
- **Ctrl+D / Cmd+D** in a cell: copies the value from the row above (like Excel). **Enter** moves to the row below.
- **+ Row** adds an empty row at the bottom, **+ Column** adds a new empty column, **×** removes a row or column.

Completely empty rows are skipped when printing.

**Dates.** Dates from Excel date cells and dates typed as YYYY-MM-DD are printed in the date format set under Settings, General. Any other text (for example 21.04.2026 typed into a cell) is printed as it is.

The pasted table and the mapping are kept when you close the browser, so you can continue later.

### 3.3 Batch Print

Batch Print prints **Number of labels** copies of one label. The number is the first field on the left. **Placeholders** below it are defined row by row: the selected design has exactly one row per placeholder, the placeholder name on the left, its value on the right. Each row has a kind; the switch for it shows at the end of the row when you point at it (on touch screens always):

- **Text**: one value for every label. The camera icon (shown while you point at or edit the field) scans a barcode or QR code into it (needs HTTPS and camera permission).
- **Date**: the box shows the date exactly as it will be printed, in the format set under Settings, General (the **change format** link leads there; it shows when you point at the row). With **Today** ticked (default) the date follows the current date automatically, also when you print tomorrow. Untick it and click the box or the calendar icon to pick a fixed date.
- **Counter**: increases with every label. Set the **Start** number, the number of **Digits** (zero padded) and an optional **Prefix** in the three boxes next to it (on phones below it); the row shows an example such as *#007, #008, …*. The counter placeholder (Sample #) gets this kind automatically.

Values are remembered per placeholder, so switching designs back and forth does not lose them.

**Show list** at the bottom opens the table of all labels with their values.

### 3.4 Label Bundles

A **bundle** is a set of labels that share the same content and differ in **one field** (the label type) plus a running number. Example: a bundle *Patient sample collection* with 3 serum, 2 plasma and 1 saliva label. You enter the patient ID, date and user once; the bundle produces 6 labels: Serum #1…#3, Plasma #1…#2, Saliva #1. **How it works** at the top of the page shows this as a diagram.

**Bundle**, at the top. Choose a bundle from the dropdown. **+ New** creates one and asks for its name (for example *Patient sample collection*); the two small icons beside it rename and delete the selected bundle. Everything below (label design, shared values, label types, numbering) is stored with the bundle, so switching bundles switches all of it, including the design in the Design bar.

**Shared values.** The values printed on every label of the bundle, entered like in Batch Print: one row per placeholder of the design, with its name, a kind (Text or Date, dates as in Batch Print) and the value. The placeholders used for the label type and the numbering are not listed here. The values are stored with the bundle: switching bundles brings back what you entered for each one.

**Labels in this bundle.** One row per label type: its **value** (Serum) and the **count** (3), with the numbers it gets next to it (*1 … 3*). **+ Label type** adds a row, **×** removes one. **Show list** at the bottom opens the table of all labels with their values.

**Where type and number are printed.** The sentence above the rows names the two placeholders, for example *The label type is printed in TEST_NAME, the number in SAMPLE*. **Change** opens the fields; in a new bundle they are open already. **Label type goes into** is the placeholder for the label type, it applies to every row. **Numbering** is the placeholder that carries the running number (for example *SAMPLE*), plus **Start**, **Digits** and **Prefix**. The number restarts for every label type, as the grey line below says. Choose *No numbering* if the labels of a type should be identical.

Bundles from earlier versions (product groups) are converted: every test becomes a label type row; the product itself is entered as a shared value.

### 3.5 Preview

The preview shows exactly the labels that will be sent, one row per label, after all counters and copies have been expanded. The number of labels is shown next to the heading **Labels** and on the Print button.

The table of labels sits in the left column (Batch Print and Label Bundles, behind **Show list**; in Table Print the grid itself is the list of labels); the label preview is in the Print column on the right, filled with the values of the label. Use ‹ › to step through the labels.

**Drawn in the browser.** The preview follows every change at once and sends nothing. Shapes, pictures, symbols, QR codes and DataMatrix codes match the printer. Text uses a substitute font, so its exact line breaks can differ slightly. ZPL from elsewhere is converted first, including EAN, UPC, Code 39 and the other barcodes the designer takes over as pictures; what the drawing cannot show (for example MaxiCode barcodes) is named below the picture; check it with a test print.

A yellow warning appears when a design placeholder has no value, for example *BATCH_ID (empty in 3 of 25)*. Fix the data or the mapping before printing. More than 100 labels are sent in several requests automatically; a red note appears when a job has more than 1,000 labels, which is more than one job may print.

### 3.6 Printing

Select design and printer, check the preview, click **Print**. The gear beside the printer opens its connection settings. The button shows the number of labels. The result is shown below the button and written to the audit log, also when the print fails.

**Which label a print counts as.** The line above **Print** names the label, for example *Counts as Type 4, Blue*. In Single Print you choose it together with the size, in the list above the design (see *Label size*). **Change** in the line does the same in every way to print: it lists the FLUICS types this size fits, each with its colours, and your own labels. Types that are not in the shop appear only if you have them in your label stock or have printed on them. Click a colour to choose type and colour at once, or the row for the last colour; on the keyboard, the left and right arrow keys choose the colour. Each type shows the colour it has in the FLUICS shop, and the colours you have in your label stock or have printed on before. Colours in your label stock come first, and if only one colour of a type is in stock, it is already selected. **+** adds a colour of your own with a name. **Contact FLUICS** below the list opens an email for a label type or colour you do not find. **Other label…** at the end opens a list of your own labels and your saved and team label sizes; **New label…** there adds a label by name, for example one that is not from FLUICS. A label chosen there stays in the list for all printers and gets its own line in the print count. **Remove this label** and **Remove this colour** take them out of the list again, labels already counted keep them. The choice is remembered for each printer and label size. It does not change the print, only under which label it is counted (see 4.5). The printer cannot see type or colour: check the line after changing the roll.

**Own label sizes.** An own size within 1 mm of a FLUICS label counts as that label. For any other size, PRINT Studio asks before the first print which labels are in the printer, and prints only after an answer. It remembers the answer for this printer and size.

**Calibrate after a new label size.** The printer measures the height of its labels once and keeps it. After inserting labels of another height, calibrate it, otherwise labels can be cut off or print in the wrong place, and the printer does not report an error. PRINT Studio shows the button **Calibrate** above **Print** when the design has another label height than the last print on this printer, and before the first print. Insert the labels, close the cover and click it; the printer moves some labels forward. On the FLUICS FP230 you can also hold the **AUTO CALIBRATION** button for 1 second. If another printer does not react, see its manual.

**Feed after another roll of the same height.** When you choose another label type or colour and the height stays the same, the button **Feed** appears instead: click it once, and the printer moves on to the next label. Both buttons also stand with every printer in the connection settings and can be used at any time.

**Print only some labels.** When a job has more than one label, this link above the buttons opens a field for it: enter label numbers from the preview, for example `1-5, 8, 10-12`. Leave it empty to print all. The buttons show how many labels will be printed (*Print 6 labels*), and numbers outside the job are flagged. Counters, dates and all other values stay exactly as in the full job, so label 8 is printed with the same running number it has in the preview. **Save label as PDF** uses the same range. The field empties itself after a successful print and when you switch the print mode.

A label counts as printed only when the printer confirms it: the print service reports a result per label, and labels reported with an error (for example *labels are empty or jammed*, *the printer lid is open*) or not confirmed in time are listed by number. Problems reported by the printer itself (labels empty or jammed, ribbon, lid open, printer busy) are shown with the printer's status code and text, for example *Printer problem: printer status 01: labels are empty or jammed*. The message says which labels were printed, which were not, and, when the printer reports a problem without saying which labels came out, which labels may be missing so you can check them. The labels still to print are entered in the print range field, for example *2 of 5 labels printed (labels 1-2). Labels 3-5 were not printed. Labels 3-5 are entered as print range*: after fixing the printer, one more click on **Print** prints only those. The audit log shows the job as *Partly*. When the print box reports an error for a label without a reason while the printer reports no problem, the message says so: click **Print** to try again. Unexpected errors are shown as *Print failed: …*; the message box below the buttons scrolls into view.

Before sending, the app asks the print service for the printer's status (a few seconds). If the printer is **offline**, it says so at once and sends nothing. If the printer reports a problem (for example labels empty), it asks whether to print anyway. While the labels are sent, the message shows the seconds waited. Jobs with large labels (pictures, or text in free or own fonts) go out in several parts, often label by label, and the message also counts the labels done; this takes a little longer. If a FLUICS printer refuses a label because it is still busy, PRINT Studio waits a few seconds and sends that label again, up to 5 times. If the printer does not answer within 45 seconds, the app stops waiting and says that the labels may or may not have printed: check the printer before printing them again. If the print service does not report per label, the message says that the labels were not confirmed one by one.

If something may be wrong with the labels, the app asks before printing and says what: placeholders without a value, text or codes that do not fit on the label, or a note about the loaded table. The first two also show in yellow below the label picture. Text or codes that do not fit are asked about at every print. For the others, the same problem is not asked about again after **Print anyway** until you reload the page. While a job runs, **Print** stays off.

Limits, checked before anything is sent:
- Jobs with more than 500 labels ask for confirmation, to catch a typo in a number of labels.
- One job prints at most 1,000 labels; split bigger jobs.
- A label design may ask for 1 to 10 copies per label (`^PQ`), the limit of the print service.
- Large jobs are sent in several requests of at most 100 labels and 100 copies. If a request fails, the following ones are not sent and the message lists the labels to print again.
- A value used inside a ZPL command of the design (for example `^PQ${COPIES}`) may not contain `^`, `~` or a line break; such a job is refused instead of printing something else. Values in text fields may contain any character: `^`, `~` and `\` are printed literally (the app adds `^FH` and hex escapes, and respects an `^FH` indicator that the design already sets).

Values are printed exactly as entered: characters that ZPL would treat as commands (`^`, `~`, `\`) are escaped automatically, so a value like `A^B` prints as `A^B`.


**Save label as PDF** downloads `fluics-print-studio-labels-<date_time>.pdf` with the same labels, one per page, at the design's label size. Use it when no printer is connected, to print on an office printer, or to archive a job. PRINT Studio makes the PDF itself, from the drawing in the browser (see 3.5) at the label's printer resolution, black and white like the printed dots; nothing is sent out and it works offline. If the labels hold something the drawing cannot show (for example a MaxiCode barcode in ZPL from elsewhere), PRINT Studio names it and asks whether to save the PDF without it. PDF exports are written to the audit log with *PDF file* as printer.

| Message | Meaning | What to do |
|---|---|---|
| Printer did not respond in time | Printer is off, offline or busy (HTTP 408) | Check power, network and paper, then print again |
| Access denied | Wrong or expired Cloud Print Access Key (403) | Check the key under Connect printer |
| Printer not found | Printer no longer linked to your key (404) | Click **Refresh** in Settings, **Connect printer**; if it stays away, contact FLUICS |
| No Cloud Print Access Key | No key stored yet | Enter the key under Connect printer |

### 3.7 Labels, ribbons and printers

Below the print view, **Labels, ribbons and printers** shows the FLUICS printer, labels and print ribbons with picture and ribbon pairing; a click opens the product in the FLUICS shop. The printer comes first, then **Cryo-proof labels** (with ribbon R20) and **Solvent resistant labels** (with ribbon R21): each group starts with its ribbon. Labels that fit the selected design (its type in the name, or the same label size) come first in their group, marked *Fits this design*. Names, prices, pack sizes and pictures come from the FLUICS shop: the app asks fluics.com for them at most once a day (only public product data is read; nothing about you or your labels is sent) and shows the date. Offline, or when the shop does not answer, it shows the prices built into this version of the app, with their date. Other currencies are in the shop. **All printers, labels and ribbons** opens the shop filtered to these products, **FLUICS shop** the whole shop. Below the products, set apart, come two more FLUICS products. **RAPID LABEL**: hazard labels with pictograms and substance name in seconds, printed on the GHS / CLP labels Type 6 and Type 7, with **Try the demo app** (no registration), **View subscription** and **More about RAPID LABEL**. Then **FLUICS CONNECT**, the plug and play inventory database for samples, reagents and equipment, with **Book an online demo**, **View subscription** and **Learn more about FLUICS CONNECT**. Click the heading to fold the section away; the app remembers it. The product pictures are loaded from fluics.com, too.

## 4. Settings (gear icon)

The gear icon opens the settings panel with five sections.

### 4.1 Connect printer

PRINT Studio works with the FLUICS FP230 and other label printers that understand ZPL, a printer language used by Zebra and many other makers. Whether a printer understands it is in its data sheet, sometimes as *ZPL emulation*. Four boxes, one for each way: **Simulator**, **Network printer (LAN)**, **USB printer** and **Cloud printing**. Click a box to open it; the one open before closes. At the right, each box shows what is connected. The gear beside the printer field opens the box of the chosen printer. While no printer is connected, the section is highlighted and the gear icon opens it directly.

**Simulator.** To try printing without a printer, open the box and click **Add**. The FLUICS FP230 simulator then stands in the printer dropdown and appears below the Print buttons while it is chosen (it needs the file `printer-3d.html` in the same folder as PRINT Studio; without that file, for example in a copy from GitHub, there is no Simulator box). **Larger** shows it across the page, **Hide** folds it away while it runs on, and **Own window** opens it in a window of its own, for example for a second screen. Reloading PRINT Studio starts it anew.

- Click the marked places on the printer or the buttons: power, feed, cover, calibrate, tear off. The calibration button is on the back. Views: 3D, 2D and cross-section.
- Choose a label from the list: the printer opens, the roll is changed (and the ribbon that goes with it), and the printer closes. The list shows the FLUICS label types and your own sizes from PRINT Studio and the team folder, up to 56.9 mm wide.
- With the cover open you can also remove the labels, and change or remove the ribbon (R20, R21).
- **Calibrate** and **Feed** in PRINT Studio work here too.
- PRINT Studio draws the labels and sends them as finished black and white dots. The result is very close to a real print, not identical in every dot.
- Its labels are not in the printed label counts, not taken off the label stock and not in the audit log.

**Network printer (LAN).** There are two ways under **Add a printer**: click **Find printers** and add your label printer from the list, or type its IP address and click **Add**. PRINT Studio then prints straight to it, without the FLUICS print server and without a Cloud Print Access Key. The printer appears in the printer dropdown under *Network printers*. Give it a name like any other printer; **Forget** removes it again.

- **What you need** (also listed in the box): a label printer that understands ZPL and accepts print data on port 9100, switched on and connected to your network; a computer or phone in the same network (a guest Wi-Fi often does not reach the printer, and in a company network IT may have to allow port 9100 to it); Chrome or Edge on Mac, Windows or Android, or Safari on a Mac.
- Tested with the FLUICS FP230 in Chrome and Edge on Mac and Windows computers and Android phones, and in Safari on a Mac. Other ZPL printers may work too. Other browsers may block it. Every browser on iPhone and iPad (also Chrome) cannot reach network printers when PRINT Studio is opened with https; PRINT Studio says so.
- **Safari on a Mac** asks at every print. **Print** opens a small window, and Safari asks there whether to send a form that is not secure: click **Send**, and the labels print. All labels of a print job go in one send, so one click is enough also for a large job. Safari asks because the printer is reached at its local address without https; the labels stay in your network. The window closes by itself after a minute. If Safari blocks the window, allow pop-up windows for the website (Safari, Settings for this Website). Safari cannot search the network or check the printer: there is only the address field. Enter the printer's address (on its self-test label, or found with **Find printers** in Chrome or Edge), and make a test print.
- If the browser asks whether PRINT Studio may access the local network, click **Allow**.
- **Find printers** searches your network. A label printer usually shows within half a minute. If none answers, the search takes up to a few minutes: it then waits for free connections, because the browser can only open a limited number at a time, and looks in more networks. Keep the page open meanwhile; the button stops the search. The first time, the browser may ask for access to your local network: click **Allow**, the search waits for it. When your computer reaches several networks, for example behind two routers, they are searched one after another until a label printer is found. It finds devices that have a web page: a recognised label printer is shown in green as *Label printer found*, everything else as *Other device* (routers, office printers and the like; **Open its web page** shows what it is). A label printer can be among those when it was not recognised. **Add** puts one in the list. A web page cannot see which network it is in, so the search tries the usual ones, most of them starting with 192.168. In a company network with other addresses, type the start, for example 10.20.30, then search again. In another network the printer gets another address: search and add it again there. A device can still be missed, more easily on a phone: typing the printer's address always works when your device reaches it. The search sends nothing to the print port, so no printer prints during it.
- The address is on the printer's self-test label. Only addresses of private networks (10.x, 172.16.x to 172.31.x, 192.168.x) are accepted. Set your router to always give the printer the same address.
- Before printing, PRINT Studio checks whether the printer's own web page answers. If not, it asks before sending anything. Some printers have no web page: then it asks every time, and you can print anyway.
- The printer does not report back: PRINT Studio says *sent*, not *printed*. Labels printed this way are only recorded in PRINT Studio's audit log (this browser, and the team folder if you copy it there). Always check the printed labels.
- A private backup contains the network printers, a configuration to share does not.

**USB printer.** **Connect USB printer** lets PRINT Studio print straight to a label printer plugged into this computer by USB, without the FLUICS print server and without a Cloud Print Access Key. The browser asks once which device to allow and remembers it; the printer then appears in the printer dropdown under *USB on this computer* (with a FLUICS Cloud Print Access Key too, both groups are listed). If the printer is not offered, **Show all USB devices** lists every USB device. Give it a name like any other printer; **Forget** removes it again.

- Works in Chrome and Edge on Mac, Linux, ChromeOS and Android (with a USB-OTG cable). Safari and Firefox cannot reach USB printers.
- The printer must understand ZPL; printers with their own language need their ZPL emulation switched on.
- Windows keeps USB printers for its own printer driver: printing then stops with a message that the printer is in use. It works only after the driver is replaced with WinUSB.
- On a Mac the printer can also stay set up in System Settings; if it is printing a job from another program at that moment, wait until it has finished.
- The printer does not report back: there is no status check before printing and no confirmation per label. Labels printed this way are only recorded in PRINT Studio's audit log (this browser, and the team folder if you copy it there). Always check the printed labels.

**Cloud printing.** Prints from any computer, tablet or phone through the FLUICS print server, also from iPhone and iPad. It needs a FLUICS Cloud Connector and a Cloud Print Access Key; they are not part of the label kits: ask connect@fluics.com. Type the key in, or scan it with the camera icon in the field (QR code or barcode, on phones and tablets). **Save and load printers** stores it and fetches the printer list. With more than three printers, **Show all … printers** beside it opens the list. There, give each printer a friendly name (for example Laboratory, Office). The name is used in the printer dropdown and in the audit log.

**Name and resolution.** Every printer in the lists has a name field and a resolution. For the FLUICS printer choose *FLUICS FP230*. For any other printer choose the make from the list (Zebra, Godex, TSC, Brady, Brother) and type the model after it, for example *Zebra ZD230*; makes that are not in the list can be typed too. Known models set the resolution by themselves, shown as *Zebra ZD230 · 203 dpi* here and in the printer dropdown. For other models choose 203, 300 or 600 dpi; it is in the printer's data sheet. A resolution in the name works too, for example *Zebra ZD421 300 dpi*. Changes are stored as you type; *✓ Saved* beside the name confirms it. Printers of your Cloud Print Access Key are FLUICS printers with 300 dpi, shown as *300 dpi (by model)*. USB printers report their model; a network printer cannot be asked by the browser. While the resolution is not set, labels are sent unchanged, as for 300 dpi.

**Zebra, Brady, TSC and other ZPL printers.** Enter make and model in the name field and keep them in the name. This follows the makers' manuals; FLUICS has not tested these printers yet, so print one label with a code and a picture first. Except for Zebra, the printers only imitate ZPL: PRINT Studio then sends pictures uncompressed.

- **Zebra**: set the printer to ZPL, not EPL. Special characters such as µ need firmware V50.14, V60.14 or later.
- **TSC**: the series TE, TX, TC, TTP and MH imitate ZPL.
- **Brady**: the BBP12, i3311, i4311, i5311 and i7500 read ZPL directly. In the ZPL settings of the i models, choose the same resolution as in PRINT Studio. The i3300, i5300, M410, M510, M511, M610, M611, M710, S3100 and S3700 need the *Brady Script Emulator for ZPL*, a box sold by Brady. The M210 and M211 do not work.
- **Citizen**: in ZPL mode, pictures and icons are not printed. QR codes and text blocks are not in the maker's command list: test them.
- **Honeywell, Brother, SATO, Bixolon**: choose the ZPL emulation in the printer's settings (ZSim on Honeywell, SZPL on SATO, BPL-Z on Bixolon).
- **DYMO** printers do not understand ZPL: use **Save as PDF** and the printer's own driver.

**FLUICS printers.** Label sizes and print settings are tested with FLUICS printers only. The printer list marks them with *✓ FLUICS*, and for any other printer a line below the list recommends a test print. Printers of your Cloud Print Access Key are marked by themselves. For a USB or network printer bought from FLUICS, click in **Settings** **FLUICS printer? Enter its serial number** and enter either number:

- the FLUICS serial number, four characters and a name, for example *AB12 Happy Owl* (on the invoice or delivery note), or
- the GoDEX serial number, *Serial No* on the type plate or the self-test label of the printer: letters and digits, for example *AB12345678* or *12345A6B*. A USB printer often fills it in by itself.

The number stays in this browser and is not part of a configuration to share. PRINT Studio checks only its form, not whether it belongs to a FLUICS printer. **Send it to FLUICS** (Settings, Connect printer) opens an email to support@fluics.com with the number; nothing is sent until you send the email. An empty field removes the registration. Any other ZPL printer works as before: make a test print first.

### 4.2 General

- **Date format**: how every date placeholder is printed, in all print modes (for example 2026-04-21, 21.04.2026, 21Apr26).
- **Unit of length**: millimetres (the default) or inches, for label sizes. Elements in the designer are always placed and sized in printer dots. Switching only changes how values are shown and entered; designs stay as they are.
- **Help improve PRINT Studio**: whether FLUICS may count your print jobs with Google Analytics. PRINT Studio asks once after the first print on studio.fluics.com; without a Yes, Google is not contacted for this and nothing is sent, and you can change your answer here at any time. After a Yes, each print job reports three things: USB, network, cloud or 3D simulator; single, table, batch or bundle; the app version. Google also receives your IP address and details of your browser and device, and may process the data in the USA. Google Analytics runs in a closed-off frame: it cannot see your labels, tables, names or Cloud Print Access Key, and no cookies are set. Copies on other addresses and downloaded files never count.
- **Reset**: **Reset app to factory defaults** removes everything stored in this browser (settings, Cloud Print Access Key, designs, bundles, entered values, audit log, the connection to the team folder, the network printers, own fonts and allowed USB printers; the files in the team folder stay) and starts again with the demo setup. Export first if you want to keep anything. The same effect: delete the site's data in the browser settings (iPhone: Settings, Safari, Advanced, Website Data; Android Chrome: site settings, Clear and reset).
- **Configuration file**: for a backup, for FLUICS support, and for colleagues without a team folder (Safari, Firefox); with a team folder, designs, printers and more are shared there already. **Export** downloads the setup (designs, placeholders, bundles, printer names, settings) as a JSON file to share with colleagues or FLUICS support; it contains **no Cloud Print Access Key, no audit log, no table data, no values entered for printing and no notes**. The fixed texts of label designs, the contents of bundles and the remembered column names of Table Print are included; the shared values of a bundle are left empty. **Private backup** downloads the same plus the Cloud Print Access Key, the audit log with the printed label content, the entered values, the notes and the pasted table, to move to another computer; its file name starts with `fluics-print-studio-PRIVATE-backup`, keep it to yourself. **Import** restores either file; a file without Cloud Print Access Key, audit log or pasted table keeps the ones already in this browser (the same goes for entered values and notes). If the file contains another Cloud Print Access Key than yours, the app says so first. A server address in a file is ignored: the key is only ever sent to print-api.fluics.com. Ids that are not plain letters, digits, `-` or `_` make the import stop. The selected printer is not part of the file: printers are loaded live from the API whenever the app is used. Rows for placeholders that exist in none of your designs, and rows that still have their default value, are dropped automatically; the `variables` block only names the placeholders with a role (date, counter) and a few legacy names. Use **Export** to share the setup or send it to FLUICS support, **Private backup** to move it to another computer. The file name contains the app version and the local date and time down to the second (`fluics-print-studio-config-v11-2026-10-13_14-05-33.json`), so repeated exports never overwrite each other. Importing a private backup replaces everything in the browser, including the audit log, so make a backup of the current state first if you want to keep it. The app asks before importing and refuses files that are not a PRINT Studio configuration; if an import fails, the previous configuration is kept.

### 4.3 Team folder

Only in Chrome and Edge: Safari and Firefox do not let a web page use a folder on the computer. The team folder is a folder that Google Drive, OneDrive, Nextcloud, Dropbox or a network drive keeps in sync on your computer, shared with your team. **Choose folder** picks it, **Change** picks another one, **Forget** stops using it (the files stay). The box shows the name of the connected folder; browsers do not tell a web page its full path. They cannot open Finder or Explorer either: **Show files** opens the file dialog inside the folder; a design picture picked there is added like a dropped one. PRINT Studio remembers the folder; after a browser restart, one click on **Reconnect** gives the access back. Three switches, all on by default, decide what goes there: **Share label designs here** (see 4.4), **Share the label stock here** (see 4.5) and **Copy the audit log here** (see 4.6). **Password for team designs** protects the designs in the folder (see 4.4). No sign-in and no server: access is whatever your cloud drive allows for that folder.

**What is in the folder.** `Label designs` holds the team designs as pictures with the design inside, `Design history` every earlier version of them (for **Earlier versions**; PRINT Studio never deletes these files). The other subfolders belong to the switches: `Audit log`, `Label stock`, `Print count`, `Printers`, `Label sizes`, `Icons`, `Bundles`, `Tables`, `Batch prints`, and `Team access` for the password and the Access Key. Designs from before this version, in the folder itself, are moved to `Label designs` by themselves.

**A new colleague** needs Chrome or Edge, the shared folder synced on the computer (with write access, or it can only be read), and here **Choose folder**. Everything the switches share then comes by itself, also the Cloud Print Access Key if it is in the folder. USB printers are allowed on each computer, and the browser asks once before the first print to a network printer.

### 4.4 My label designs

**Edit ZPL with care.** The design is sent to the printer as is. Keep the printer settings in the design (`^MT`, `^MD`, `^PR`, `^PW`, `^MU`: media type, darkness, speed, width, units) as delivered with your printer setup; changing them can spoil labels or misalign the printer. Check every change in the preview. Usage is under your own responsibility. If you need a new or adapted design, write to support@fluics.com or order one at https://fluics.com/product/custom-template/. Labels and ribbons for the FLUICS printers: https://fluics.com/labels.

A label design (a *template* in the FLUICS print API) is the ZPL code of one label plus its size (width, height, printer resolution); designs made in the designer also keep their design and open on the canvas (see 3.1). To learn ZPL, the Code view of the designer links to Zebra's [ZPL programming guide](https://docs.zebra.com/us/en/printers/software/zpl-pg.html) with the complete command reference. Write `${NAME}` where a value should be printed. Below the ZPL editor all placeholders are listed: the ones used in this design first, then the ones used in your other designs; **click a placeholder to insert it at the cursor**. Two names have a built-in role: the date placeholder opens as a date row and the counter placeholder as a running number (their chips say so when you point at them). The placeholder dropdowns of Table Print, Batch Print and Label Bundles offer the placeholders of the selected design. Drag a design card by its grip (the six dots before **Edit**) to change the order of the designs, which is the order of the design dropdowns; this works with mouse and touch. With the keyboard, focus the grip and use the arrow keys.  Do not include `^XA` and `^XZ`, the API adds them. Every design card in the overview shows the label drawn in the browser, like the designer canvas (placeholders shown as `${…}`); nothing is sent out. ZPL not made in the designer is drawn as far as the designer can convert it; what it cannot draw is named below the picture (*Not drawn: …*). The printer's own font differs slightly; check the rendered preview in the Print column or a test print before printing many labels.

**My label designs**, the button at the top of **Single Print & Designer**, opens a window with the designs **Saved in this browser**; label designs stored on the FLUICS print server are not loaded. If FLUICS set a printer to print only the designs stored for it on the server, PRINT Studio refuses to print on that printer with a message. Every card shows the label drawing, name and size; the ZPL code is in Single Print & Designer, under **Code**. Designs are edited in **Single Print & Designer**: a click on the label, or **Edit**, closes the window and opens the design there, in the Visual or the Code view. The menu **⋯** on a card has the rest: **Edit**, **Rename**, **Make a copy** (right below the original, named *… (copy)*), **Share**, **Save to team folder** (see below), **Earlier versions** and **Delete** (only in this browser; a copy in the team folder stays there, and the question before deleting says so). Its last lines say when the design was last saved (YYYY-MM-DD hh:mm; *Saved before* and a date for designs from before PRINT Studio kept this) and its resolution. Drag the grip beside the menu to change the order. **New Label Design** at the top of the window starts a new one. An open design stays as it is while you look at the others. In Table Print, Batch Print and Label Bundles the same window opens from **Label design**: there a click on the label chooses the design for that mode, and the chosen one has a yellow frame.

**Sharing label designs.** **Share** on a design card (or **Share** next to Save in Single Print & Designer) passes a saved design on in several ways, all without a server and without an account:

- **Copy link**: copies the design name and a link to the design. Paste it into a chat or email with Cmd+V (Windows: Ctrl+V). The link opens PRINT Studio and offers the design on any device; the design sits after `#t=` in the link, a part browsers do not send to the web server. Designs with pictures make long links: Slack refuses links over a few thousand characters, Teams and email take them.
- **Slack** and **Teams**: on a phone or tablet the share menu opens with the share picture and the text; the picture file carries the design inside. On a computer the picture and the text are copied and the app opens: paste with Cmd+V (Windows: Ctrl+V). Teams gets the link alone, without the design name, because Teams shortens a pasted link only when no other text comes with it. Slack gets the link only when it is short enough; for longer ones Slack gets the picture with the design name, and the picture carries the design.

The share picture is a PNG of the label with name, label size and when the picture was made (YYYY-MM-DD hh:mm, local time; the label is drawn in the browser like the design cards). A thin strip of coloured pixels along its bottom edge holds the design as well, so a copied and pasted picture (or one saved from Slack or Teams) still adds the design when you drop or paste it into PRINT Studio; screenshots, photos of the screen and JPEG copies do not. Its file name has the same date and time, for example *Type-1-Labels_2026-12-05_14-30.print-studio.png*. To keep a design as a file, use the team folder.

To add a shared design, open the link (or paste it anywhere on the page outside a text field), or drop the picture file anywhere on the page (also onto the designer). **Add a shared design** and **Open picture** above your own designs do the same. PRINT Studio asks before adding it, gives it a free name and opens it in Single Print & Designer. Only the design is shared: name, label size, ZPL code and the designer layout; never the Cloud Print Access Key, printers, placeholder values or the audit log. Shared designs are checked like an imported configuration, but they come from someone else: make a test print and check the label before using it. Designs with pictures make long links (some chat apps cut them); the picture always works. Links open this page; a copy opened from a file on disk links to the public app at studio.fluics.com, because a file path cannot be opened by others (the public app reads share links from version 1.7 on).

**Team folder designs.** Until a team folder is set up, a yellow box above your designs offers **Set up team folder**, which takes you to the section Team folder. With a team folder chosen there (see 4.3) and **Share label designs here** switched on, **Save to team folder** in the menu **⋯** of a design card saves the design there as a picture with the design inside (the share picture; a file with the same name is replaced after asking). Without a folder yet, a short dialog offers **Choose folder**; the design is saved once you choose it. The sync app of your cloud drive uploads it, and everyone who has the folder sees it. My label designs shows your own designs first; *✓ Team folder* beside the size means that the folder has the same version. Below them, under *Only in the team folder*, come the folder's designs you do not have yet, with label drawing, name and size: **+ Add** copies one into your designs. The folder is read again each time you open My label designs; **↻ Refresh** does it at once. **Show designs only in the folder** hides or shows that lower part (hidden, it shows how many there are). Designs from the folder may come from colleagues: make a test print and check the label before using one. After saving a new design in Single Print, the confirmation offers to save it to the team folder as well. While saving, the button says *Saving…*, then *✓ Saved*.

**Team master.** The version of a design in the team folder is the team master; your own designs are copies in your browser. Saving never waits for the team folder: the design is saved in this browser at once.

- **Team designs.** A design that is in the team folder is a team design: every save also goes there, without a question. If the folder is not connected at that moment (for example after the browser was restarted, or the cloud drive is offline), the line below the design name says *Waiting for the team folder*, and so does the design card. The design goes to the folder by itself once it is connected again, also after closing the browser; **Reconnect** in that line does it at once. Above the designs, the team folder box counts the designs that wait.
- **Where a design is saved.** With a team folder, the line **Save in** below the design name shows the place, also before the first save: **Team folder** (this browser and the team folder) or **This browser** (only here). You can change it at any time; with unsaved changes it counts from the next save. A version already in the team folder stays there. If nothing is chosen yet, the first save asks once. **Save to team folder** in the menu of a design card also makes it a team design.
- **Questions.** A save asks only if a colleague changed the team master since your version (their changes would be lost; **Only in this browser** keeps the team master), or for the team password.

**Another version in the team folder.** A line on the design card says so, and a line above the designs counts them. *New version in the team folder*: a colleague changed it, you did not. *Changed here, not in the team folder*: you changed it. *Different version in the team folder*: both were changed, or this browser never had the team's version. Click **Compare** to see both side by side, then choose **Get the team version** or **Save mine for the team**. The version you replace stays under **Earlier versions**. If both drawings look the same, the difference is in the ZPL code, the sample values or the view.

**Earlier versions** also brings back an older version of the team master.

**Sizes, icons, bundles, tables and batch prints.** With a team folder and **Share label sizes, icons, bundles, tables and batch prints here** switched on (Settings, Team folder), these can be shared too. Only what you save there is shared; everyone with the folder can read it.

- **Own label sizes**: after **Save size**, PRINT Studio asks whether the size goes to the team folder as well; **Save in team folder** beside a saved size does it later. Colleagues find it in the size list under *Sizes from the team folder*.
- **Own icons**: the same question comes after **Save as own icon…**. **Save my icons in the team folder** in the **Icon** palette shares the ones you already have. Colleagues find them under *Icons from the team folder*. They are plain PNG pictures in the subfolder `Icons`; a picture you put there yourself becomes an icon too (black prints, white does not).
- **Bundles, tables and batch prints**: **Save in team folder** stores the bundle, the table or the Batch Print entries under a name, with the values and the design. **Open from team folder**, beside it, lists them; **Open** brings one into your browser as a copy. A missing design is added to your designs (make a test print), and if the team folder has a design of that name, its current version is used. Values you have entered are replaced only after asking; a bundle with the same name is kept, and the opened one gets a number. Do not save patient or confidential data there.

Each item is one file in a subfolder: `Label sizes`, `Icons`, `Bundles`, `Tables`, `Batch prints`. Saving under a name that exists asks before replacing it; removing asks too. If the folder has a team password, both need it. Changes you make after opening stay in your browser until you save to the team folder again.

**Printers.** With **Share printers here** switched on (Settings, Team folder), network printers go to the team folder with their name, resolution and FLUICS serial number, and so do the names, resolutions and serial numbers you gave Cloud Print printers. Colleagues get them by themselves the next time the folder is read; a printer shared there shows *in the team folder* below its address. A change (a new name, for example) is written there at once, or once the folder is connected again. **Forget** on a shared network printer asks whether to remove it for everyone or only in this browser; one forgotten only here does not come back. USB printers stay in each browser: every computer has to allow its own. Each printer is one file in `Printers`.

**Who may change team designs.** There are two ways, and they work together:

- **Password for team designs** (Settings, Team folder): PRINT Studio asks for the password before it replaces a design in the folder, once per browser tab. Adding new designs stays open to everyone. The password is stored in protected form (as a hash) in its own subfolder, `Team access`, in the file `print-studio-team.json`; it cannot be looked up. If your cloud drive allows separate rights for subfolders, give colleagues read-only access to `Team access`: then only you can change or remove the password. There is one password per folder: changing or removing it needs the current one. If two people set a first password before the cloud drive has synced, one of them counts for everyone after the sync (usually the one saved last); agree on one person who sets it. If the password is lost, someone with write access can delete the file `print-studio-team.json` in `Team access` and set a new one. This prevents changes by mistake, but it is not a lock: someone who may write to the folder can still replace or delete files outside PRINT Studio.
- **Cloud Print Access Key for the team** (Settings, Team folder): **Put this key there** stores the key of this browser in `Team access/cloud-print-access-key.json`, after asking (and after the password for team designs, if one is set). A colleague who connects the folder and has no key yet gets it without typing, and later keys follow as long as that browser uses the folder's key. A browser with its own key keeps it; **Use it here** switches to the folder's key, **Replace it with this key** puts the own key there. **Remove** takes it out of the folder; browsers that have it keep it. The key is stored as it is, not protected: everyone who can open the folder can read it and print with your printers. Folders from before (`Team password`, or the file in the folder itself) are moved to `Team access` by themselves.
- **Rights in your cloud drive**: for real protection, give colleagues read-only access to the folder. PRINT Studio then shows the designs and says that the folder cannot be changed. For the audit log copy and the label stock, they need write access to the subfolders `Audit log` and `Label stock` (and to `Bundles`, `Tables` and so on, if they should save there), if your cloud drive allows separate rights for subfolders.

**Earlier versions.** Each time a saved design is replaced, PRINT Studio keeps the version before it. **Earlier versions** on a design card lists them with picture, date and time; **Restore** puts one back as your design, and the version you had stays in the list. Your browser keeps the last 30 versions per design; deleting the design deletes them, and they are not part of the configuration file or the private backup. With a team folder, every version saved there is also kept in the subfolder `Design history`, with time and browser (for example *Mac-Chrome-k3x9*), and all colleagues see it in the list. PRINT Studio never deletes these files. The history starts with this version of PRINT Studio. A renamed design starts a new history in the team folder.

**Team folder not connected.** If the browser no longer allows access (for example after a restart), a box says *Team folder … is not connected* above the designs, in Team folder and in the Audit Log; **Reconnect** gives the access back. If the folder was moved, renamed or deleted, or the cloud drive is offline, the box says it *cannot be opened*, with **Try again** and **Choose folder**. Until then, the folder's designs are not shown, and prints and team designs stay in this browser; they are copied once the folder works again.

### 4.5 Labels & stock

**Label stock** warns you before labels run out. **+ Add label**: choose label type and colour, enter how many labels you have now (all rolls, also the one in the printer) and from how many left on you want a message. Every print takes its labels off; *Unclear* labels are taken off too, so the message comes rather too early than too late. When the limit is reached, a message at the top of the page names the label and how many are left. **Got it** closes it in your browser; **Enter new stock** opens the entry. **Order** opens the page of that label type in the FLUICS shop (choose the colour there; own labels have no link). **Other type or colour?** in the message and **Send a request** below the stock open an email to support@fluics.com with the questions FLUICS needs answered; nothing is sent until you send the email. After a delivery, click **Change** and enter the new total.

With a team folder and **Share the label stock here** switched on, there is one stock for everyone: prints of all colleagues are taken off, and everyone gets the message. Everyone with write access to the folder can change the stock. Each browser writes its own file in `Label stock`, with label numbers only, no printed values. Good to know:

- The message appears in PRINT Studio, when it is open and connected to the folder; it checks at the start, when you come back to the page, after a print and every five minutes. There is no email.
- Prints of colleagues arrive once the cloud drive has synced, so the number can be a little behind.
- The Audit Log shows the label size of the design below the label type, and Export CSV has it in the column *Label Size*. So you see when labels were counted under a type of another size.
- Only labels printed with PRINT Studio are taken off, under the label named in the line above **Print**. Labels printed from other programs, torn off or used for alignment are not counted: correct the number now and then.
- A stock entered before the team folder was connected stays in that browser; enter it again for the team.

**Printed labels** counts every single label by printer, label type and colour, for this month and in total, with the date each line counts from. Identical copies count one by one: 3 labels with `^PQ5` are 15. Labels the printer refused are not counted, and labels without a clear answer are shown apart as *Unclear*. USB and network printers do not confirm, so labels sent to them count as printed. PDFs do not count. **Export CSV** lists the count by month, printer, label type and colour. **Reset** at the end of a line sets that counter back to 0 after asking; the other lines and the audit log stay. A line at 0 can be taken out with **Remove**. The count belongs to this browser: it is kept when the audit log is cleared, is not part of any export file, and is deleted by a factory reset or by clearing the browser data.

**For the whole team.** With a team folder and **Count printed labels here** switched on (Settings, Team folder), the table shows the labels of all computers that use the folder; a line above it says how many computers have counted so far. Each browser writes its own file in `Print count`, so the cloud drive never has to merge two versions. A network printer is one line by its address, also though each computer has added it on its own. **Reset** then starts a line at 0 on all computers. **Export CSV** lists every computer's labels, with a column *Computer*. If the folder is not connected, the labels of the other computers are shown as last read.

### 4.6 Audit Log

Every print attempt is recorded with timestamp (local time with UTC offset), printer, design, mode (Batch, Bundle or Paste), bundle name or data source (file name, Clipboard or Manual entry), label type, number of labels (*4 / 12* means 4 of 12 printed), result (*OK*, *Partly* or *Error*), error text, app version and the full ZPL of every label. **Export CSV** downloads the log, **Clear** deletes it after confirmation. The log keeps the most recent 500 entries. It is stored **only in this browser on this device, not on the print server**: other devices and browsers keep their own log, and clearing the browser data deletes it. Export it regularly if you need it for documentation. Browsers limit the storage per site (typically about 5 MB); when it is full, the label details (ZPL) of the oldest entries are removed first and a note tells you so.

**Copy in the team folder** (Chrome and Edge). Until a team folder is set up, a yellow box in the Audit Log offers **Set up team folder**. With a team folder chosen and **Copy the audit log here** switched on (see 4.3), every print is also added to `Audit log/<this browser>.csv` in that folder, for example `Audit log/Mac-Chrome-k3x9.csv`; the Audit Log then lists the prints of all computers that use the folder, with a column *Computer*, and names this browser's file. The list shows the newest 500 prints, **Export CSV** has all of them. If a file cannot be read, the section says so. **Clear** is not offered there, because the files in the folder stay. Each browser writes its own file, so two computers never change the same file and the cloud drive makes no conflict copies. The file only grows: new prints are added to its end, the 500-entry limit and **Clear** do not apply to it. Choosing a folder first adds the prints already in the log. While the browser has no access to the folder (after a restart, until **Reconnect** is clicked), prints wait in the app and are added at the next write; the Audit Log section says how many are waiting. Everyone who has the folder can read the file, including the values printed on the labels, and can change it: it shows the team what was printed, it is not tamper-proof proof. Switched off, prints are no longer added; switched on again, the copy continues with the next print (prints made while it was off are not added).

### 4.7 Notes

A free-text field for ideas and reminders, stored with the configuration.

## 5. Where the data lives

Everything (designs, settings, Cloud Print Access Key, audit log, entered values and tables) is stored in this browser's local storage, separately for every web address and every browser. To carry it over, use **Private backup** and **Import** (Settings, General).

**Opened as a file from your computer**, PRINT Studio shares this storage in Chrome and Edge with all other HTML files opened from the same computer, also from other folders. Such a file could read the Cloud Print Access Key. If you use a key, the web version (https://studio.fluics.com/print/index.html) or your own web server is safer, because other sites cannot read its storage. Settings, Connect printer reminds you of this when the page is open as a file.

**Several tabs** of the same browser work together: designs, bundles, settings and the audit log saved in one tab appear in the others. What you type for printing stays separate in each tab. If the same design is changed in two tabs, the one saved last counts.

## 6. Versions and updates

Releases are published in the GitHub repository [FLUICS-com/print-studio](https://github.com/FLUICS-com/print-studio), each as a tag (`v1.0`, `v1.1`, …) with the app (`index.html`), this manual and an example configuration. The version is shown in the footer and is written into every exported configuration (`appVersion`) and into every audit entry. Newer versions read configurations exported from older versions; the settings are converted automatically on import. To update: export your configuration in the old version, open the new file, import the configuration. If both files are opened from the same folder in the same browser, they share the stored settings, so the new version picks them up without an import. After an update, the app shows once a short note on what changed since the version you used last.

**Version 1.24** (December 2026):

- Connect printer has four boxes: simulator, network printer, USB printer and cloud printing.
- **Calibrate** and **Feed**: PRINT Studio shows the button above **Print** when another label size or roll needs it.
- The line above **Print** names the label a print counts as; **Change** corrects it.
- Designs are chosen by their picture, and label size, type and colour are in one list.
- A new label starts with a name made of its type or size and the date.
- Team folder: **Compare** shows your version of a design beside the one of your team; **Save in** sets where a design is saved.
- Table Print and Label Bundles are simpler.
- Nine new designs for a fresh installation. Saved designs stay as they are.
- On studio.fluics.com, PRINT Studio asks whether FLUICS may count print jobs with Google Analytics (see *Help improve PRINT Studio* in chapter 4).

**Version 1.23** (December 2026):

- **Team folder for the whole lab**: its own section in the settings. Besides the designs it can hold label sizes, icons, bundles, tables, batch prints, printers, the print count and the Cloud Print Access Key. A new colleague only chooses the folder. See 4.3.
- **Fonts**: free fonts in the designer's *Font* list, each shown in its own look, and your own TTF or OTF fonts. Inter and Fira Mono come with the app.
- **Copy for AI**: your own AI assistant prepares links or a table for a design. **Link a Google Sheet** reads a sheet you published.
- **Printers**: Zebra, Brady, TSC and other ZPL printers, FLUICS printers by serial number, and network printers from Safari on a Mac. **Find printers** searches more networks and misses fewer printers. See 4.1.
- **Designer**: change several selected elements at once, align elements that are larger than the label, and see a name in grey for every empty placeholder.
- Large Cloud Print jobs are sent in parts, and a label the busy print service refuses is sent again.
- **Accessibility**: the settings, this manual and the design canvas work with the keyboard alone, and screen readers read out print results. See 7.1.
- The Labelary preview is gone: labels are only drawn in your browser.

**Version 1.22** (December 2026):

- **Print links for Excel and Google Sheets**: PRINT Studio makes a spreadsheet for a design. A link in each row opens that label filled in, and the print list link opens Table Print for all rows.
- The Labelary preview is now only an option under Settings, General. **Save label as PDF** asks before it leaves out something the browser cannot draw.
- Pasted ZPL is drawn closer to the print: labels turned by 180° (`^POI`), shifted labels (`^LS`), sizes in mm or inches (`^MU`) and right alignment in `^FO`. Mirrored labels, half resolution and special characters in other character sets are named as left out.

**Version 1.21** (December 2026):

- **Printer in your network** (experimental): prints to a ZPL label printer by its IP address, without a Cloud Print Access Key. **Find printers** searches the network. See 4.1.
- **Unsaved design changes are kept** when the page is closed or reloaded. After printing a changed design in Single Print, a button below the print message saves it.
- Designer: one **Add** row with Text, Code, Line, Box, Draw, Image and Icon; many more icons, **own icons** from pictures, free **rotation** of images, icons and drawings, and the font Fira Mono.
- Paste to Print is now **Table Print**: paste a table, upload one or type it in. Placeholders are shown by name in every print mode.
- **Printed labels** in Settings, Audit Log counts labels by printer, label type and colour, with CSV export.
- Printing starts faster, and more than 10 identical labels go out in one request.
- Safety: a warning before printing labels that do not fit; what is saved in several tabs is kept together; **Export** leaves out entered values and notes (a private backup has them).
- Share: **Copy link**, **Slack** and **Teams**, with shorter links. The default designs use capital placeholders. Texts are easier to read.

**Version 1.20** (December 2026):

- **GHS labels**: the **GHS** element prints up to four hazard pictograms from a placeholder such as `${GHS}`, on the GHS label sizes Type 6 (65 × 35 mm) and Type 7 (100 × 54 mm). The printed red diamonds show behind the design; the GHS tiles in New label start with a ready design. Pasted GHS ZPL opens turned.
- Turned labels are shown the way they read. Portrait labels can be shown turned: a question when the size is chosen, and the **View** button.
- Elements keep their reading start when they grow; empty placeholders show in grey; new **User** symbol. A placeholder chip replaces the text of a new text field.
- New default designs; shared pictures look like a label.
- Paste to Print shows the empty label before rows are entered. Printing and **Save label as PDF** wait until a drawing is finished with **Done**.
- The tour has seven steps and keeps its card off the label. The team folder shows as `.../Name`. The size list has Type 12 as 23.9 × 12.7 mm; the 65 × 35 and 100 × 54 mm sizes are the GHS ones.

**Version 1.9** (December 2026):

- The label preview is drawn in the browser and follows every change; nothing is sent. **Check with Labelary** below it renders one label with Labelary when needed. **Labelary preview for every label** in Settings, General stays optional.
- **Save label as PDF** makes the PDF in the browser. Only if the labels hold something the drawing cannot show, PRINT Studio asks whether Labelary may make it.
- In the Visual view of Single Print the canvas is the preview; no second picture beside Print.
- Team folder: shows the connected folder; a click opens the file dialog inside it. Clear boxes when it is not connected or cannot be opened, with **Reconnect**. Your designs come first, yellow when the team folder has them too; the designs only in the folder follow below. Team designs go to the folder at every save, without waiting.
- Design cards and the designer's Duplicate and Delete use icons.
- The API key is now called **Cloud Print Access Key** and can be scanned with the camera.
- Phones: settings and scanner fit the screen, designs can be reordered by touch, scanned values fill placeholders.
- Hidden characters are removed from texts; right-aligned text with special characters ends at the edge.
- **Reset** also forgets the team folder and USB printers.
- The demo design *Type 4 Labels* has a new layout with QR code and GS1-128 barcode.

**Version 1.8** (December 2026):

- **Team folder** in Settings, General: two switches choose whether label designs are shared there and whether the audit log is copied there. **Show designs only in the folder** hides the folder's designs you do not have in My label designs.
- Design cards show the label picture and the date it was saved. Drag a card by its grip to change the order.
- **Share**: **Copy link**, **Slack** or **Teams**. Picture file names carry the date and time.
- The tour shows all four print modes and the team folder. **Tour** in the header starts it again.
- **Notes** is the last settings tab. The demo design *Type 4 Labels* has a new layout.

**Version 1.7** (December 2026):

- **Share** a label design as a link or a picture with the design inside, also into Slack and Teams. **Add a shared design** opens them.
- **Design folder**: label designs in a folder your team keeps in sync (Google Drive, OneDrive, Nextcloud or a network drive), with **Save to folder** on each design. The audit log is copied there as well.
- **USB printer on this computer** (experimental): print straight to a USB label printer from Chrome or Edge.
- The designer has a **Visual** and a **Code** view. **Export as PDF** asks before it uses the online label preview.
- Label designs are no longer loaded from the print server. The Base URL field is gone from Settings.
- The app file is now `index.html`. Shop section with the Laboratory Label Kit (cryo), and better layouts on phones.

**Version 1.6** (December 2026):

- **Text colour**: *Black* or *Invert*, for example white text on a black box.
- **Layer order**: right-click an element on the label for **Bring to front**, **Bring forward**, **Send backward** and **Send to back** (also Ctrl / Cmd + `]` and `[`).
- **White** symbols, icons and pictures print only the symbol in white, without a black square. Templates saved earlier keep their black square.
- The footer and this manual ask for a test print and a check of every printed label.

**Version 1.5** (December 2026):

- **Guided tour** for new users: offered once on the first start, again any time with **Show me around** in this manual. Paste to Print, Batch Print and Label Bundles show one short hint the first time they are opened.
- **New label**: **Design New Label** opens the label sizes with what each fits best, **Custom size** and *Pre-filled* starts; or start with a template. New users see the sizes right on the page.
- **Label designer**: type text straight on the label, resize from any corner, save own label sizes. Elements are added with a yellow chip that you drag or click onto the label.
- **Draw** freehand on the label with an eraser and undo; **Edit drawing** opens a drawing again. The pen draws black, white or inverted.
- Element settings as icon buttons (rotation, alignment, fill, font, line direction, colour); icons, symbols and pictures can be white on black or inverted; new symbols Heart and Star.
- **QR codes**: choose the error correction (L 7%, M 15%, Q 25%, H 30%).
- Clearer message when the print box rejects a label; no prices in the shop section.

**Version 1.4** (December 2026):

- **One layout for all print modes**: Template bar on top, the mode's content on the left, the Print column (printer, rendered label, Print) on the right. Paste to Print, Batch Print and Label Bundles are grouped as *Print from data*; the Template bar lists the placeholders the template expects.
- **Label designer**: boxes and lines (black, white or invert), several elements selected and moved together, **Duplicate**, pictures by click, paste or drag and drop from a folder, symbols in two groups (standard symbols and own symbols). ZPL from elsewhere is converted when you switch to **Design**, with a note on what was left out or changed and a way back to the original code. A hint offers a corrected name when the label size no longer fits the type in the template name.
- **Paste to Print**: one label per row (no Copies column); the grid's # is the label number for the print range; the yellow line above the grid only appears when a placeholder has no column.
- **Single Print**: up to 100 identical labels (above 10 sent as separate labels), a pointer to Batch Print from 20.
- **Label Bundles** entered like Batch Print: fixed shared value rows, the label type placeholder chosen once, numbering on one line.
- **Labels, ribbons and printers** from the FLUICS shop below the print view, with current prices, the labels for the selected template first, RAPID LABEL and FLUICS CONNECT.
- New factory templates *Type 4 Labels (textblock, icons, image)* and *Type 1 Labels (text only)*.
- **Safety**: imported audit logs are reduced to plain values; all outside libraries are pinned by hash; the styling is built into the file, so the app looks right offline.

**Version 1.3** (November 2026):

- **Label designer** in Single Print: text, text blocks, QR code, DataMatrix and Code 128 on a canvas, FLUICS label sizes and own sizes. What the canvas shows is printed, also before saving.
- **ZPL code view** with a rendered preview next to the code, and **Paste ZPL** to print or save any label code.
- **Save as new template**, and **Save and use in** Paste to Print, Batch Print or Label Bundles.
- **Identical labels** in Single Print: 1 to 10 copies (`^PQ`). Labels without placeholders can be printed there, too.
- New factory label templates (after **Reset** or on a fresh install): all four are designs now. The Type 1 QR code template prints *Name* and *Date* and encodes `${barcode}`. Long text in the circle of Type 12 is refused instead of cut off. Your own saved templates are not changed by the update.
- **Fixed**: the QR code of the old factory template *Type 1 Labels (qr code)* left out the first three characters of the name. If you still use a saved copy, replace `^FD${NAME}` with `^FDLA,${NAME}` in its line with `^BQN`.
- Questions and messages appear in the app instead of browser pop-ups.
- Label templates show the preview boxes also while the rendered preview is off; Connect printer comes first in the settings.

**Version 1.2** (October 2026):

- **Optional: Select print range**: print or save only some labels of a job (`1-5, 8`); after a partly failed print the missing labels are entered there.
- An offline printer is reported at once (status check before sending) instead of leaving *Sending…* on screen; the app waits at most 45 seconds for an answer.
- Printer problems (out of labels, lid open, ribbon, busy) are now always shown; before, they were hidden when the print service had accepted the labels.
- Label templates are edited inside their card instead of a pop-up; **Clone** copies a template.
- Paste to Print: **View original data** shows what was actually pasted or uploaded.
- **Export** leaves out the pasted table (column assignments stay); **Private backup** keeps it.
- Paste to Print remembers your column assignments by column name, across reloads and new pastes or uploads; switching **First row contains column names** keeps them, and the setting itself is remembered.
- A fresh install (and **Reset**) opens in **Single Print** with the template *Type 1 Labels (qr code)*.
- New factory label templates (after **Reset** or on a fresh install): the text fields of Type 1 (text only), Type 4 and Type 12 print on one line instead of a text block. Your own saved templates are not changed by the update.
- The browser tab shows *FLUICS PRINT Studio* without the version.

**Version 1.1** (October 2026), safety release after an external review:

- A label counts as printed only when the printer confirms it; failed labels are listed by number and the audit log marks the job as *Partly*.
- Copies are checked before sending: 1 to 10 per label (`^PQ`), at most 1,000 labels per job, requests of at most 100 copies.
- Values are escaped per ZPL field, respecting an `^FH` indicator in the template; values with `^` or `~` inside a ZPL command are refused.
- The Labelary preview is off until you agree to send label content to labelary.com.
- **Export** no longer contains the API key or the audit log; **Private backup** does.
- Configuration files can no longer run code in the app (ids are checked, generated buttons carry no code); the Excel reader is updated to SheetJS 0.20.3.

**Version 1.0** (September 2026), the first release:

- Four print modes in the top bar: Single Print, Paste to Print (Excel and CSV import or manual entry with column-to-placeholder mapping, cell editing and fill-down), Batch Print (placeholder rows with text, date or counter values) and Label Bundles (sets of label types × count with shared values and numbering per type).
- Everything is driven by the `${…}` placeholders of the label templates; template and printer are remembered per mode and per bundle.
- Date fields show the printed format, with a calendar picker and an automatic *Today* option.
- Label preview rendered by Labelary on load, when you move on to the next field, or on click; **Save label as PDF** without a printer.
- Settings behind the gear icon (General, Connect printer, Label templates with previews, reordering and clickable placeholders, Notes, Audit Log); manual behind the book icon.
- Clean configuration export (API key kept, printers and stale entries left out, file names stamped to the second), factory reset, factory defaults with the FLUICS demo templates and bundles.
- Safe printing: values are escaped for ZPL, partial prints are reported, large jobs need confirmation, full browser storage is handled, and the app also runs from plain-HTTP servers.

## 7. Keyboard and accessibility

**Table Print grid and windows**

| Keys | Action |
|---|---|
| Enter | Move to the same column in the row below |
| Tab / Shift+Tab | Next / previous cell |
| Ctrl+D / Cmd+D | Copy the value from the row above |
| Escape (in a dialog) | Close without saving |
| Escape (settings, manual or code scanner open) | Close; in a field, the first Escape only leaves the field |

**Label canvas in the designer** (press Tab until the canvas has a dark frame)

| Keys | Action |
|---|---|
| Space / Shift+Space | Select the next / previous element |
| Arrow keys | Move the selection by one dot, with Shift by ten |
| Enter | Edit the selected text |
| Delete or Backspace | Remove the selection |
| Ctrl+D / Cmd+D | Duplicate the selection |
| Ctrl+Z / Cmd+Z | Undo |
| Escape | Select nothing |

Size, position and rotation can also be typed into the fields below the canvas.

### 7.1 Accessibility

PRINT Studio is built with WCAG 2.1 level AA in mind, the level the European standard EN 301 549 asks for. This is our own check, not a certificate.

- Everything needed to design and print a label works with the keyboard alone. **Skip to content** is the first stop of the Tab key.
- Print results, warnings and errors are announced to screen readers.
- Text contrast is at least 4.5:1, and the page works at a width of 320 pixels, which is the same as 400 % zoom on a usual screen.
- Animations are switched off if your system asks for reduced motion.

Known limits: freehand drawing needs a mouse, pen or finger (use **Image** or **Icon** instead). Tell us about any barrier you meet: connect@fluics.com.

## 8. Troubleshooting

- **Pasted text lands in one column**: the data was copied as plain text without tabs. Copy the cells directly from Excel, or save as CSV and upload.
- **Numbers or dates look different than in Excel**: numbers arrive as Excel shows them, but with a decimal point and without thousands separators (1.000,5 becomes 1000.5). Dates are read as real dates and printed in the configured date format.
- **Excel file does not load**: the Excel reader is loaded from the internet on first use. Without connection, save the sheet as CSV or paste the cells instead.
- **Barcodes on the design canvas are grey boxes**: the barcode drawing is loaded from the internet on first use. Printing does not need it.
- **The end of a text is missing on the label**: the text is too long for its text block. Raise Max. lines, widen the block or use a smaller font.
- **Pasted ZPL prints too light or in the wrong place**: the printer settings (`^MD`, `^PW`, `^LH` …) are missing in the code. Copy them from a template that prints well.
- **Camera icon does nothing**: barcode scanning needs HTTPS (or localhost) and camera permission.
- **Configuration disappeared**: the browser's site data was cleared, or PRINT Studio was opened at another address or in another browser. Import your last export.

FLUICS GmbH · Fürstenstr. 15 · 80333 München · connect@fluics.com · https://fluics.com
