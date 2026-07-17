import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';


import * as strings from 'ApplicationCustomizerApplicationCustomizerStrings';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import Header from './components/Header';
import { IHeaderProps } from './components/IHeaderProps';
import Footer from './components/Footer';
import { IFooterProps } from './components/IFooterProps';
const LOG_SOURCE: string = 'ApplicationCustomizerApplicationCustomizer';

export interface IApplicationCustomizerApplicationCustomizerProperties {
  
 CompanyName:string;
 footerText:string;
 logoUrl?:string
}
export default class ApplicationCustomizerApplicationCustomizer
  extends BaseApplicationCustomizer<IApplicationCustomizerApplicationCustomizerProperties> {
private _topPlaceHolder:PlaceholderContent|undefined;
private _bottomPlaceHolder:PlaceholderContent|undefined
  
public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);

    this.context.placeholderProvider.changedEvent.add(this,this._renderedPlaceholders);
    this._renderedPlaceholders();

    return Promise.resolve();
  }

  //on render top and bootom placeholder
  private _renderedPlaceholders():void{
    //top placeholder
    if(!this._topPlaceHolder){
      this._topPlaceHolder=this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top,{onDispose:this._onDispose});

      if(!this._topPlaceHolder){
        Log.error(LOG_SOURCE,new Error(`Top placeholder is not available`));
        return;
      }
      if(this._topPlaceHolder.domElement){
        const headerProps:IHeaderProps={
          companyName:this.properties.CompanyName|| 'Contoso LTD.',
          logoUrl:this.properties.logoUrl,
          siteurl:this.context.pageContext.web.absoluteUrl,
          userDisplayName:this.context.pageContext.user.displayName
        };
        const headerElement:React.ReactElement<IHeaderProps>=
        React.createElement(Header,headerProps);
        ReactDOM.render(headerElement,this._topPlaceHolder.domElement)
      }
    }
    //bootom placeholder
    if(!this._bottomPlaceHolder){
      this._bottomPlaceHolder=this.context.placeholderProvider.tryCreateContent(PlaceholderName.Bottom,{onDispose:this._onDispose});

      if(!this._bottomPlaceHolder){
        Log.error(LOG_SOURCE,new Error(`Bottom placeholder is not available`));
        return;
      }
      if(this._bottomPlaceHolder.domElement){
        const currentYear:number=new Date().getFullYear();
        const defaultFooter:string=`@ ${currentYear} ${this.properties.CompanyName||'Contoso Ltd.'} All rights reserved`;

        const footerrops:IFooterProps={
          footerText:this.properties.footerText||defaultFooter,
          companyName:this.properties.CompanyName||'Contoso Ltd.'
        }
        const footerElement:React.ReactElement<IFooterProps>=
        React.createElement(Footer,footerrops);
        ReactDOM.render(footerElement,this._bottomPlaceHolder.domElement)
      }
    }
  }
  private _onDispose=():void=>{
    Log.info(LOG_SOURCE,`Diposing header/footer placeholder`);
    if(this._topPlaceHolder&& this._topPlaceHolder.domElement){
      ReactDOM.unmountComponentAtNode(this._topPlaceHolder.domElement)
    }
      if(this._bottomPlaceHolder&& this._bottomPlaceHolder.domElement){
      ReactDOM.unmountComponentAtNode(this._bottomPlaceHolder.domElement)
    }
    this._topPlaceHolder=undefined;
    this._bottomPlaceHolder=undefined
  }
}
