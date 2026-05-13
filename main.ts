function Kanan1 () {
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorC,
    20,
    0
    )
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorD,
    50,
    0
    )
}
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        Maju1()
    } else if (receivedNumber == 2) {
        Mundur1()
    } else if (receivedNumber == 3) {
        Kiri1()
    } else if (receivedNumber == 4) {
        Kanan1()
    } else if (receivedNumber == 0) {
        Stop1()
    }
})
function Kiri2 () {
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P2,
    20,
    DigitalPin.P12,
    1
    )
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P14,
    150,
    DigitalPin.P13,
    1
    )
}
function Kanan2 () {
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P2,
    150,
    DigitalPin.P12,
    1
    )
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P14,
    20,
    DigitalPin.P13,
    1
    )
}
function Stop1 () {
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorC,
    0,
    1
    )
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorD,
    0,
    1
    )
}
function Mundur1 () {
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorC,
    50,
    1
    )
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorD,
    50,
    0
    )
}
function Kiri1 () {
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorC,
    50,
    1
    )
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorD,
    20,
    1
    )
}
function Maju2 () {
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P2,
    150,
    DigitalPin.P12,
    0
    )
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P14,
    150,
    DigitalPin.P13,
    1
    )
}
function Maju1 () {
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorC,
    80,
    0
    )
    RoboticsWorkshop.DDMmotor2(
    MotorChannel.MotorD,
    80,
    1
    )
}
function Stop2 () {
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P2,
    0,
    DigitalPin.P12,
    1
    )
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P14,
    0,
    DigitalPin.P13,
    1
    )
}
function Mundur2 () {
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P2,
    150,
    DigitalPin.P12,
    1
    )
    RoboticsWorkshop.DDMmotor(
    AnalogPin.P14,
    150,
    DigitalPin.P13,
    0
    )
}
basic.showIcon(IconNames.Heart)
radio.setGroup(2)
basic.forever(function () {
	
})
