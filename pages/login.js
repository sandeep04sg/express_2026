export default function login() {
  return `<form action="/submit" method="post">
    <input type="text" name="user" placeholder="enter name" id="user"/>
    <br/><br/>
    <input type="password" name="password" placeholder="enter password" id="password" />
    <br/><br/>
    <button>Submit</button
    </form`
}