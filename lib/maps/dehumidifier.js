module.exports = (Mapper, Service, Characteristic) => ({
  class:    'dehumidifier',
  service:  Service.HumidifierDehumidifier,
  onService: (service, { device }) => {
    // only supports dehumidification
    service.getCharacteristic(Characteristic.TargetHumidifierDehumidifierState).updateValue(Characteristic.TargetHumidifierDehumidifierState.DEHUMIDIFIER);
    service.getCharacteristic(Characteristic.TargetHumidifierDehumidifierState).setProps({
      validValues: [
        Characteristic.TargetHumidifierDehumidifierState.DEHUMIDIFIER
      ],
    });
  },
  required: {
    onoff: {
      characteristics: Characteristic.Active,
      get : (value, { service }) => {
        // update current state
        const characteristic = Characteristic.CurrentHumidifierDehumidifierState;
        service.getCharacteristic(characteristic).updateValue( characteristic[value ? 'DEHUMIDIFYING' : 'INACTIVE' ] );
        return Characteristic.Active[ value ? 'ACTIVE' : 'INACTIVE' ];
      },
      set : (value) => {
        // update target state
        return value === Characteristic.Active.ACTIVE;
      }
    },
    measure_humidity: Mapper.Characteristics.RelativeHumidity.Current
  },
  optional : {
    fan_speed:           Mapper.Characteristics.RotationSpeed,
    target_humidity:     Mapper.Characteristics.RelativeHumidityDehumidifierThreshold,
    target_humidity_max: Mapper.Characteristics.RelativeHumidityDehumidifierThreshold,
  }
});
