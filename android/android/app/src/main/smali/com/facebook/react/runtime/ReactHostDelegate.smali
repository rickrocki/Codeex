.class public interface abstract Lcom/facebook/react/runtime/ReactHostDelegate;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation runtime Lcom/facebook/react/common/annotations/UnstableReactNativeAPI;
.end annotation


# virtual methods
.method public abstract getBindingsInstaller()Lcom/facebook/react/runtime/BindingsInstaller;
.end method

.method public abstract getJsBundleLoader()Lcom/facebook/react/bridge/JSBundleLoader;
.end method

.method public abstract getJsMainModulePath()Ljava/lang/String;
.end method

.method public abstract getJsRuntimeFactory()Lcom/facebook/react/runtime/JSRuntimeFactory;
.end method

.method public abstract getReactPackages()Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/facebook/react/ReactPackage;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getTurboModuleManagerDelegateBuilder()Lcom/facebook/react/ReactPackageTurboModuleManagerDelegate$Builder;
.end method

.method public abstract handleInstanceException(Ljava/lang/Exception;)V
.end method
