function parseSafe(s) {
    try {
        return Number(s);
    } catch (NaN) {
        return "No es numero";
    }
    }