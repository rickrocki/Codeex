.class public abstract Lro;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lwb;

.field public static final b:Lxb;

.field public static final c:Lxb;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Lfv3;->b(I)Lwb;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    sput-object v0, Lro;->a:Lwb;

    .line 7
    .line 8
    invoke-static {}, Lfv3;->c()Lxb;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    sput-object v0, Lro;->b:Lxb;

    .line 13
    .line 14
    invoke-static {}, Lfv3;->c()Lxb;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    sput-object v0, Lro;->c:Lxb;

    .line 19
    .line 20
    return-void
.end method
