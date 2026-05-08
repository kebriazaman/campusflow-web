export const getStatusStyle = (status) => {

    const styles = {
        APPROVED: 'bg-success-100 text-success-700',
        REJECTED: 'bg-danger-100 text-danger-700',
        PENDING: 'bg-warning-100 text-warning-700',
    };
    
    return styles[status] || styles.PENDING;
};