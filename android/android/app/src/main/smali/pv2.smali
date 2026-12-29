.class public abstract Lpv2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Llg1;

.field public static final b:Lif0;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Llg1;

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    invoke-direct {v0, v1}, Llg1;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lpv2;->a:Llg1;

    .line 8
    .line 9
    new-instance v0, Lif0;

    .line 10
    .line 11
    invoke-direct {v0, v1}, Lif0;-><init>(B)V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lpv2;->b:Lif0;

    .line 15
    .line 16
    return-void
.end method
