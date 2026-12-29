.class public final synthetic Lm92;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lz32;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Lcom/facebook/react/views/textinput/ReactEditText;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/views/textinput/ReactEditText;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lm92;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lm92;->b:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final test(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    iget-byte v0, p0, Lm92;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lm92;->b:Lcom/facebook/react/views/textinput/ReactEditText;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Lcom/facebook/react/views/text/internal/span/CustomLetterSpacingSpan;

    .line 9
    .line 10
    invoke-static {p0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->c(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/views/text/internal/span/CustomLetterSpacingSpan;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :pswitch_0
    check-cast p1, Lcom/facebook/react/views/text/internal/span/ReactUnderlineSpan;

    .line 16
    .line 17
    invoke-static {p0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->e(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/views/text/internal/span/ReactUnderlineSpan;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0

    .line 22
    :pswitch_1
    check-cast p1, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;

    .line 23
    .line 24
    invoke-static {p0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->f(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    return p0

    .line 29
    :pswitch_2
    check-cast p1, Lcom/facebook/react/views/text/internal/span/ReactForegroundColorSpan;

    .line 30
    .line 31
    invoke-static {p0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->a(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/views/text/internal/span/ReactForegroundColorSpan;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    return p0

    .line 36
    :pswitch_3
    check-cast p1, Lcom/facebook/react/views/text/internal/span/ReactBackgroundColorSpan;

    .line 37
    .line 38
    invoke-static {p0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->d(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/views/text/internal/span/ReactBackgroundColorSpan;)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    return p0

    .line 43
    :pswitch_4
    check-cast p1, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    .line 44
    .line 45
    invoke-static {p0, p1}, Lcom/facebook/react/views/textinput/ReactEditText;->g(Lcom/facebook/react/views/textinput/ReactEditText;Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;)Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    return p0

    .line 50
    nop

    .line 51
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
