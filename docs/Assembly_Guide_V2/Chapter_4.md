# Chapter 4: Flight Controller (FC) Board 

!!! info "Printable backup"
    The [3D build guide](../kit-viewer/index.md) is the main guide. This chapter is bench work for the step [Finish and test every board first](../kit-viewer/viewer.html?step=prep).

In this chapter, the user will learn how to assemble the PROVES Flight Controller (FC) Board.

!!!Warning
    ***Before continuing:** it is important to note that gloves should worn when soldering and it should be done in a well-ventilated area to avoid the harmful fumes.*</span>

### Installing the 433 MHz HOPERF (Radio Module)

!!! Note
    The Radio Module Footprint is located below the CubeSat Logo and has a white rectangle

**1.** When soldering the radio, the exposed metal part on the underside of the module should be taped up with Kapton Tape in order to avoid contact with the copper pads on the HopeRF footprint of the FC Board.
*<p align="center"> **Figure 4.1a: Taped Section of Radio Module**</p>*
![Figure 4-2](images/radiota.jpeg)
  

**2.** Align the radio module to the white rectangular outline. Refer to Figure 4-1b. 
*<p align="center">**Figure 4.1b: Radio Module Footprint**</p>*

![Figure 4.1b](images/Radio_Module.jpeg)

  
 

**3.** On the radio module, there is a dot on the metal side which should be next to the C15 connection.
![Figure 4-3](images/radioc15.png) 
 *<p align="center">**Figure 4.2: Front Side of Radio Module** </p>*

**4.** Tape down the radio module to ensure that it stays in place while soldering the pins of the radio module to the copper pads of the footprint on the FC Board.

**5.** Once the radio module is aligned and secured, begin soldering.

**6.** Once radio module is properly soldered, it should the same as Figure 4.4.

*<p align="center">**Figure 4.3: FC Board with Soldered Radio Module**</p>*
![Figure 4-4](images/radiofc.jpeg)


**7.** Solder the copper pads of **JP6** together to make a connection for the radio module.

**8.** On **JP10**, create a jump by soldering the middle pad to the 5V pad together.


## Installing the RF-SMA (Radio Frequency - Surface Mount Adapter)

**1.** The RF-SMA that will be used for this section is seen in Figure 4.4.
   *<p align="center">**Figure 4.4: RF-SMA**</p>*

   ![Figure 4-4](images/RFMA.jpeg) 

!!! Note
    Ensure that the RF-SMA that you are using matches the footprint seen on the Internal FC Board. Check the KiCAD Schematics for further details. Refer to Figure 4-5 to located the footprint. 
  *<p align="center">**Figure 4.5: RF-SMA Footprint**</p>*
  ![Figure 4-5](images/XYZ.jpeg) 
  

**2. Proper Orientation**

&nbsp;  **a.** Refer to the XYZ Coordinate Axis on the FC Board as seen in Figure 4-6. 

&nbsp; **b.** Point the **connector side** of the RF-SMA in the **Y-** direction relative to the XYZ coordinate axis on the board. 
  *<p align="center">**Figure 4.6: XYZ Coordinate Axis**</p>*
  ![Figure 4-6](images/RF-SMA.jpeg) 

**3. Soldering the RF-SMA** 

!!! Tip 
    Tape down the RF-SMA to secure it and ensure that it is not loose when soldering the pins to the holes of the footprint.
    
    If Tape is not available, try and find an item or object to keep the board level to ensure the RF-SMA is secure and not loose.

&nbsp; **a.** Solder the 5 pins of the RF-SMA to the 5 holes of the footprint.

&nbsp; **b.** Refer to Figure 4.8, to see what proper installation should look like.
*<p align="center">**Figure 4.8 Proper Installation**</p>*
![Figure 4-6](images/Full_Board.jpeg) 
  
  

