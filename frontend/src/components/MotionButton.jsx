import { motion } from "framer-motion";

const MotionButton = ({ className = "", type = "button", children, ...props }) => {
    const MotionBtn = motion.button;

    return (
        <MotionBtn
            type={type}
            className={className}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.18 }}
            {...props}
        >
            {children}
        </MotionBtn>
    );
};

export default MotionButton;
