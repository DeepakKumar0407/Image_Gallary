import {cleanEnv,str} from 'envalid'

const env = cleanEnv(process.env,{
    PEXEL_API: str()
})

export default env