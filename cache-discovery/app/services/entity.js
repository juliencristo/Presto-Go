const entity = {
    data: [
        {
            id: 1,
            label: 'label 1',
        },
        {
            id: 2,
            label: 'label 2',
        },
        {
            id: 3,
            label: 'label 3',
        },
    ],
    async get() {
        const result = await new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    fetch_at: new Date(),
                    data: entity.data,
                });
            }, 5000);
        });
        return result;
    },

    set(id, input) {
        this.data.find((item) => item.id === parseInt(id, 10)).label = input.label;
    },
};

module.exports = entity;
