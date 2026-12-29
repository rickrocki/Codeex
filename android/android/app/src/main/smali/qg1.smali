.class public abstract Lqg1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Z = false

.field public static final b:Lhw1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lhw1;

    .line 2
    .line 3
    const/16 v1, 0xb

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lhw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lqg1;->b:Lhw1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public abstract a(Z)V
.end method
