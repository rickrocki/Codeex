.class public interface abstract Lcom/facebook/react/devsupport/DevServerHelper$PackagerCommandListener;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/devsupport/DevServerHelper;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x609
    name = "PackagerCommandListener"
.end annotation


# virtual methods
.method public abstract customCommandHandlers()Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/facebook/react/packagerconnection/RequestHandler;",
            ">;"
        }
    .end annotation
.end method

.method public abstract onPackagerConnected()V
.end method

.method public abstract onPackagerDevMenuCommand()V
.end method

.method public abstract onPackagerDisconnected()V
.end method

.method public abstract onPackagerReloadCommand()V
.end method
