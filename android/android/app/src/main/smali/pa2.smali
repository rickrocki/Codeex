.class public final synthetic Lpa2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/os/Handler$Callback;


# instance fields
.field public final synthetic a:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;


# direct methods
.method public synthetic constructor <init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lpa2;->a:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final handleMessage(Landroid/os/Message;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lpa2;->a:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 2
    .line 3
    invoke-static {p0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->b(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Landroid/os/Message;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method
