module.exports = (Mapper, Service, Characteristic) => ({
  class:    'humidifier',
  service:  Service.HumidifierDehumidifier,
  onService: (service, { device }) => {
    // only supports humidification
    service.getCharacteristic(Characteristic.TargetHumidifierDehumidifierState).updateValue(Characteristic.TargetHumidifierDehumidifierState.HUMIDIFIER);
    service.getCharacteristic(Characteristic.TargetHumidifierDehumidifierState).setProps({
      validValues: [
        Characteristic.TargetHumidifierDehumidifierState.HUMIDIFIER
      ],
    });
  },
  required: {
    onoff: {
      characteristics: Characteristic.Active,
      get : (value, { service }) => {
        // update current state
        const characteristic = Characteristic.CurrentHumidifierDehumidifierState;
        service.getCharacteristic(characteristic).updateValue( characteristic[value ? 'HUMIDIFYING' : 'INACTIVE' ] );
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
    target_humidity:     Mapper.Characteristics.RelativeHumidityHumidifierThreshold,
    target_humidity_min: Mapper.Characteristics.RelativeHumidityHumidifierThreshold,
  }
});
