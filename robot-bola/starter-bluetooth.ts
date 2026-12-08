// Starter Robot Bola (Builder Day 2) - Code and Robo Champs
// Motor: M1 roda kiri, M2 roda kanan, M3 penendang
// Ekstensi: bluetooth, nezha2 (PlanetX boleh ikut terpasang)
// Project Settings: "No Pairing Required: Anyone can connect via Bluetooth"
// Tugas anak: isi bagian TENDANG di paling bawah.

let pesan = ""

bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Happy)
})

// Kalau koneksi putus, robot berhenti supaya tidak jalan sendiri
bluetooth.onBluetoothDisconnected(function () {
    nezhaV2.comboStop()
    basic.showIcon(IconNames.No)
})

bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    pesan = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
    if (pesan.includes("MAJU")) {
        nezhaV2.comboRun(35, nezhaV2.VerticallDirection.Up)
    } else if (pesan.includes("MUNDUR")) {
        nezhaV2.comboRun(35, nezhaV2.VerticallDirection.Down)
    } else if (pesan.includes("KIRI")) {
        nezhaV2.start(nezhaV2.MotorPostion.M1, 35)
        nezhaV2.start(nezhaV2.MotorPostion.M2, 35)
    } else if (pesan.includes("KANAN")) {
        nezhaV2.start(nezhaV2.MotorPostion.M1, -35)
        nezhaV2.start(nezhaV2.MotorPostion.M2, -35)
    } else if (pesan.includes("STOP")) {
        nezhaV2.comboStop()
    } else if (pesan.includes("TENDANG")) {
        // TENDANG: isi dengan 2 blok motor M3 di sini
    }
})

// Tombol A di micro:bit: tampilkan nama robot lagi
input.onButtonPressed(Button.A, function () {
    basic.showString(control.deviceName())
})

bluetooth.startUartService()
nezhaV2.setComboMotor(nezhaV2.MotorPostion.M1, nezhaV2.MotorPostion.M2)
// Tampilkan nama robot saat menyala, anak mengetik nama ini di controller
basic.showString(control.deviceName())
basic.showIcon(IconNames.Yes)
