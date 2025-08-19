const series = data.series.map((s) => {
  const sData = s.fields.find((f) => f.type === 'number').values.buffer || s.fields.find((f) => f.type === 'number').values;
  const sTime = s.fields.find((f) => f.type === 'time').values.buffer || s.fields.find((f) => f.type === 'time').values;

  return {
    name: s.refId,
    type: 'line',
    showSymbol: false,
    smooth: true,
    areaStyle: {
      opacity: 0.2,
      color: {
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          { offset: 0, color: '#ff9900' },
          { offset: 1, color: 'transparent' }
        ]
      }
    },
    lineStyle: {
      width: 2,
      color: '#ffaa33'
    },
    data: sData.map((d, i) => [sTime[i], d.toFixed(2)]),
  };
});

setTimeout(() => echartsInstance.dispatchAction({
  type: 'takeGlobalCursor',
  key: 'dataZoomSelect',
  dataZoomSelectActive: true,
}), 500);

echartsInstance.on('datazoom', function (params) {
  const startValue = params.batch[0]?.startValue;
  const endValue = params.batch[0]?.endValue;
  locationService.partial({ from: startValue, to: endValue });
});

return {
  backgroundColor: '#1e1e1e',
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#2c2c2c',
    borderColor: '#ffaa33',
    textStyle: {
      color: '#fff',
    },
  },
  legend: {
    left: 'center',
    bottom: 10,
    data: data.series.map((s) => s.refId),
    textStyle: {
      color: '#ccc',
      fontSize: 12,
    },
  },
  toolbox: {
    show: true,
    iconStyle: {
      borderColor: '#ffaa33',
    },
    feature: {
      dataZoom: {
        yAxisIndex: 'none',
      },
      saveAsImage: {
        title: 'Salvar',
        iconStyle: {
          borderColor: '#ffaa33',
        }
      }
    }
  },
  xAxis: {
    type: 'time',
    axisLine: {
      lineStyle: {
        color: '#ffaa33',
      }
    },
    axisLabel: {
      color: '#ccc',
    }
  },
  yAxis: {
    type: 'value',
    min: 'dataMin',
    axisLine: {
      lineStyle: {
        color: '#ffaa33',
      }
    },
    axisLabel: {
      color: '#ccc',
    },
    splitLine: {
      lineStyle: {
        color: '#333',
      }
    }
  },
  grid: {
    left: '5%',
    right: '5%',
    top: '5%',
    bottom: 60,
    containLabel: true,
  },
  series,
};
