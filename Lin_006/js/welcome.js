let chart1 = echarts.init(document.getElementById('chart1'))
            var option = {
                title: {
                    text: '员工入职情况',
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                    type: 'line',
                    },
                },
                xAxis: {
                    type: 'category',
                    data: ['03.20', '06.22','09.15', '12.04'],
                },
                yAxis: {
                    type: 'value',
                },
                series: [
                    {
                        type: 'line',
                        smooth: true,
                        data: [6, 14, 8, 10]
                    },
                ],
            }
            // 展示图表
            chart1.setOption(option)

            // 初始化echarts实例
            var chart2 = echarts.init(document.getElementById('chart2'))
            var option = {
                title: {
                    text: '部门员工分布',
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)',
                },
                legend: {
                    orient: 'vertical',
                    left: 'right',
                    data: ['市场部','研发部','运维部'],
                },
                series: [
                    {
                        name: '部门员工分布',
                        type: 'pie',
                        radius: '55%',
                        center: ['50%', '60%'],
                        data: [
                            {value: 8, name: '市场部'},
                            {value: 10, name: '研发部'},
                            {value: 4, name: '运维部'}
                        ],
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)',
                            },
                        },
                    },
                ],
            }
            // 展示图表
            chart2.setOption(option)
