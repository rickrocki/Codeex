.class public final Lkc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final d:Lkotlin/Lazy;


# instance fields
.field public final a:I

.field public final b:Lyb0;

.field public c:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lz3;

    .line 2
    .line 3
    const/16 v1, 0x13

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sget-object v1, Llk1;->W:Llk1;

    .line 9
    .line 10
    invoke-static {v1, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    sput-object v0, Lkc1;->d:Lkotlin/Lazy;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lyb0;

    .line 5
    .line 6
    invoke-direct {v0}, Lyb0;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lkc1;->b:Lyb0;

    .line 10
    .line 11
    iget v0, v0, Lyb0;->a:I

    .line 12
    .line 13
    iput v0, p0, Lkc1;->a:I

    .line 14
    .line 15
    return-void
.end method
