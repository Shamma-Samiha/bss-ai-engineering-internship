class Tooltip {}

class ProjectItem {
  constructor(id, updateProjectListFunction) {
    this.id = id;
    this.updateProjectListsHandler = this.updateProjectListsFunction;
    this.connectMoreInfoButton();
    this.connectSwitchButton()
  }

  connectMoreInfoButton() {


  }
  connectSwitchButton() {
    const projectItemElement = document.getElementById(this.id);
    const switchButton = projectItemElement.querySelector('button: last-of-type'); // prottek box er last button ta
    switchButton.addEventListener('click', )

  }
}


class ProjectList {
  projects = []; // initializing empty array


  constructor(type) {

    this.type = type;

    const prjItems = document.querySelectorAll(`#${type}-projects li`);
    for (const projectItm of prjItems) {

      this.projects.push(new ProjectItem(projectItm.id, this.switchProject.bind(this))); // age initialize kora empty array te jabe


    }
    console.log(this.projects);
  }


  setSwitchHandlerFunction(switchHandlerFunction){
    this.switchHandler = switchHandlerFunction;
  }

  addProject() {
    console.log(this);
  }

  switchProject() {

    this.switchHandler(this.projects.find(p=> p.id !== projectId));

    this.projects = this.projects.filter(p=> p.id !== projectId);
  }
}



class App {
  static init() {
    const activeProjectsList = new ProjectList('active');
    const finishedProjectsList = new ProjectList('finished');
    activeProjectsList.setSwitchHandlerFunction(finishedProjectsList.addProject.bind(finishedProjectsList));
    finishedProjectsList.setSwitchHandlerFunction(activeProjectsList.addProject.bind(activeProjectsList));

  }
}

App.init();