.class Lcom/horcrux/svg/SvgPackage$24;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljavax/inject/Provider;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/horcrux/svg/SvgPackage;->getViewManagersMap(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/Map;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Ljavax/inject/Provider;"
    }
.end annotation


# instance fields
.field final synthetic this$0:Lcom/horcrux/svg/SvgPackage;


# direct methods
.method public constructor <init>(Lcom/horcrux/svg/SvgPackage;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/SvgPackage$24;->this$0:Lcom/horcrux/svg/SvgPackage;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public get()Lcom/facebook/react/bridge/NativeModule;
    .locals 0

    .line 1
    new-instance p0, Lcom/horcrux/svg/RenderableViewManager$FeGaussianBlurManager;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/horcrux/svg/RenderableViewManager$FeGaussianBlurManager;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public bridge synthetic get()Ljava/lang/Object;
    .locals 0

    .line 7
    invoke-virtual {p0}, Lcom/horcrux/svg/SvgPackage$24;->get()Lcom/facebook/react/bridge/NativeModule;

    move-result-object p0

    return-object p0
.end method
