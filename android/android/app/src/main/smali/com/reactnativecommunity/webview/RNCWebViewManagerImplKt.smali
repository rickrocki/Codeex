.class public final Lcom/reactnativecommunity/webview/RNCWebViewManagerImplKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final invalidCharRegex:Ltc2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ltc2;

    .line 2
    .line 3
    const-string v1, "[\\\\/%\"]"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lcom/reactnativecommunity/webview/RNCWebViewManagerImplKt;->invalidCharRegex:Ltc2;

    .line 9
    .line 10
    return-void
.end method

.method public static final getInvalidCharRegex()Ltc2;
    .locals 1

    .line 1
    sget-object v0, Lcom/reactnativecommunity/webview/RNCWebViewManagerImplKt;->invalidCharRegex:Ltc2;

    .line 2
    .line 3
    return-object v0
.end method
