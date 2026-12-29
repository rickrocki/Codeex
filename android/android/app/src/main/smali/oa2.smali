.class public final synthetic Loa2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltf1;


# instance fields
.field public final synthetic a:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

.field public final synthetic b:Lgd2;


# direct methods
.method public synthetic constructor <init>(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lgd2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Loa2;->a:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 5
    .line 6
    iput-object p2, p0, Loa2;->b:Lgd2;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final intercept(Lsf1;)Lqe2;
    .locals 1

    .line 1
    iget-object v0, p0, Loa2;->b:Lgd2;

    .line 2
    .line 3
    check-cast p1, Lob2;

    .line 4
    .line 5
    iget-object p0, p0, Loa2;->a:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 6
    .line 7
    invoke-static {p0, v0, p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->a(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;Lgd2;Lob2;)Lqe2;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
