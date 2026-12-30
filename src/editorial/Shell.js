import React from 'react';
import Layout from '@theme/Layout';
export default function Shell({ children, className = '', ...rest }) { return <Layout {...rest} wrapperClassName={`ed ${className}`}><main>{children}</main></Layout>; }
