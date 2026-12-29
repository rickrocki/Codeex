.class public final Lhb0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljr2;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lhb0;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lhb0;->b:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lhb0;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lhb0;->b:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    check-cast p0, Llf0;

    .line 10
    .line 11
    iget-object p0, p0, Llf0;->j:Landroid/content/Context;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Landroid/content/Context;->getCacheDir()Ljava/io/File;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :pswitch_1
    new-instance v0, Lkq1;

    .line 23
    .line 24
    check-cast p0, Landroid/app/ActivityManager;

    .line 25
    .line 26
    invoke-virtual {p0}, Landroid/app/ActivityManager;->getMemoryClass()I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    shl-int/lit8 p0, p0, 0x14

    .line 31
    .line 32
    const v1, 0x7fffffff

    .line 33
    .line 34
    .line 35
    invoke-static {p0, v1}, Ljava/lang/Math;->min(II)I

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    const/high16 v2, 0x2000000

    .line 40
    .line 41
    if-ge p0, v2, :cond_0

    .line 42
    .line 43
    const/high16 p0, 0x400000

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_0
    const/high16 v2, 0x4000000

    .line 47
    .line 48
    if-ge p0, v2, :cond_1

    .line 49
    .line 50
    const/high16 p0, 0x600000

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    div-int/lit8 p0, p0, 0x4

    .line 54
    .line 55
    :goto_0
    const/16 v2, 0x100

    .line 56
    .line 57
    invoke-direct {v0, p0, v2, v1, v1}, Lkq1;-><init>(IIII)V

    .line 58
    .line 59
    .line 60
    return-object v0

    .line 61
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
