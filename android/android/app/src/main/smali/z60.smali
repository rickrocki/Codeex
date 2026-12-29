.class public interface abstract Lz60;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final k:Ljb0;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Ljb0;

    .line 2
    .line 3
    const/16 v1, 0xb

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljb0;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lz60;->k:Ljb0;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public abstract loadForRequest(Ly41;)Ljava/util/List;
.end method

.method public abstract saveFromResponse(Ly41;Ljava/util/List;)V
.end method
