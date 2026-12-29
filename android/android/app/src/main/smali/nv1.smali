.class public final Lnv1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lsv1;

.field public final b:Lp4;

.field public c:I


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput v0, p0, Lnv1;->c:I

    .line 6
    .line 7
    new-instance v0, Lsv1;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Lsv1;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lnv1;->a:Lsv1;

    .line 13
    .line 14
    new-instance v0, Lp4;

    .line 15
    .line 16
    invoke-direct {v0, p1, p0}, Lp4;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lnv1;)V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lnv1;->b:Lp4;

    .line 20
    .line 21
    return-void
.end method
