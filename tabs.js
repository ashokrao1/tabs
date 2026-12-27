(function(){
    //constructor
    this.Tabs = function(){

        //from param
        var data = [];
        if(arguments[0] && arguments[0].constructor === Object){
            this.params = arguments[0];
            data = this.params.data;
            this.domId = this.params.domId;
        }   

        this.$tabs = null;
        this.$list = [];
        this.data = Array.isArray(data) ? data : [];
        Tabs._nextId = (Tabs._nextId || 0) + 1;
        this.suffix = Tabs._nextId;
          init.call(this);
      /*
            [{
                label: "newyork",
                items: [{
                    link: "newyork edge",
                    rating: 3

                },{
                    link: "newyork edge",
                    rating: 3
                }]
            }, {}]
        */
    }
    //public
    Tabs.prototype.addTab = function(item){
        if(item){ this.data.push(item); setTabs.call(this); }
    }

    Tabs.prototype.removeTab = function(index){
        if(Number.isInteger(index) && index >= 0 && index < this.data.length){ this.data.splice(index, 1); setTabs.call(this); }
    }

    Tabs.prototype.setTabs = function(items){
        this.data = Array.isArray(items) ? items : [];
        setTabs.call(this);
    }

    //private
    function escapeHtml(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

    function init(){
        this.$tabs = document.createElement("div");
        this.$tabs.className = "container";
        setTabs.call(this);
    }

    function setTabs(){
        var _that = this, $temp = null, $html = "";
        this.$list = [];
        for(var i=0, len=this.data.length; i<len; i ++){
            $temp = null;
            $temp = _getItemTemplate(i === 0);
            var item = this.data[i] || {};
            // Single-pass fill so title/content containing {{...}} or $ patterns cannot corrupt the template.
            var values = { ID: _that.suffix + "-" + i, TITLE: escapeHtml(item.title), CONTENT: item.content || "" };
            $temp = $temp.replace(/\{\{(ID|TITLE|CONTENT)\}\}/g, function(m, key){ return values[key]; });
            this.$list.push($temp);
        }

        $html = this.$list.join("");
        this.$tabs.innerHTML = $html;
        //document.getElementById(this.domId).innerHTML = $html
        var host = document.getElementById(this.domId);
        if(!host){ throw new Error("Tabs: no element with id " + this.domId); }
        host.innerHTML = "";
        host.append(this.$tabs);

    }

    function _getItemTemplate(open){
        var template = '<div class="tab">'
            + '<input id="{{ID}}" type="checkbox" name="tabs"' + (open ? ' checked' : '') + '>'
            + '<label for="{{ID}}">{{TITLE}}</label>'
            + '<div class="tab-content">'
            + '{{CONTENT}}'
            + '</div>'
            + '</div>';

        return template;
    }

    //event listeners

})()
