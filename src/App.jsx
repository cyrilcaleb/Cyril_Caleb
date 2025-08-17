import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Food from './Food.jsx'
import Card from "./Card.jsx";
import Button  from './Button/Button.jsx';
import Students from './Students/Students.jsx'
import UserGreeting from './userGreeting/UserGreeting.jsx';
import List from './list/List.jsx';
import ImgOnClick from './ImgOnClick.jsx';
import Components from './components/Components.jsx';
import Form from './form/Form.jsx';
function App() {
    const products = [{id: 1, name: "toyota", price: 10000}, 
                        {id: 2, name: "lexus", price: 30000}, 
                        {id: 3, name: "benz", price: 100000}, 
                        {id: 4, name: "rolls royce", price: 1000000}, 
                        {id: 5, name: "honda", price: 9000}, 
                        {id: 6, name: "ferrari", price: 500000}, 
                        {id: 7, name: "bughatti", price: 500000}]
    const brands = [{id: 8, name: "hewlett packard", price: 10000}, 
                    {id: 9, name: "dell", price: 30000}, 
                    {id: 10, name: "toshiba", price: 100000}, 
                    {id: 11, name: "lenovo", price: 1000000},]
    return(
        <>
            <h1>cyril caleb react app</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Veritatis est cum minima, rem in tempora dignissimos numquam necessitatibus nam asperiores culpa. Suscipit voluptates eum modi iste perferendis est. Ipsa, sed.</p>
            <Header/>
            <Food/>
            <Card/><br />
            <Button/><br />
            <Students name="ariyo josephine" age={47} isStudent={false}/>
            <Students name="idowu micheal" age={26} isStudent={false}/>
            <Students name="ariyo ifeoluwa" age={15} isStudent={true}/>
            <Students name="ariyo peace" age={16} isStudent={true}/>
            <Students name="ariyo temitope" age={19} isStudent={true}/>
            <Students name="ariyo samuel" age={18} isStudent={true}/>
            <UserGreeting isLoggedIn={false} username="caleb"/>
            {products.length > 0 && <List items = {products} section="car products"/>}
            {brands.length > 0 && <List items = {brands} section="laptop brand"/>}
            <ImgOnClick/><br />
            <Components/><br />
            <Form/><br />
            <Footer/>
        </>
    )
}

export default App
