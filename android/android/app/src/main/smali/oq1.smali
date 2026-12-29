.class public final Loq1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lso2;


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-wide/16 v0, 0x0

    .line 5
    .line 6
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0}, Lxi3;->a(Ljava/lang/Object;)Lso2;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    iput-object v1, p0, Loq1;->a:Lso2;

    .line 15
    .line 16
    new-instance p0, Ldb2;

    .line 17
    .line 18
    invoke-direct {p0, v1}, Ldb2;-><init>(Lso2;)V

    .line 19
    .line 20
    .line 21
    invoke-static {v0}, Lxi3;->a(Ljava/lang/Object;)Lso2;

    .line 22
    .line 23
    .line 24
    return-void
.end method
